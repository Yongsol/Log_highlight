// ==UserScript==
// @name         LIMS Org Highlight (2/2 · Lib QC Prefetch)
// @namespace    macrogen.lims.org.highlight
// @version      0.7.2-lib-qc-companion
// @description  Early-prefetch Lib QC Post Sales for the separately installed LIMS Org Highlight engine.
// @match        https://lims3.macrogen.com/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addStyle
// @grant        unsafeWindow
// @run-at       document-start
// @license      MIT
// ==/UserScript==

(() => {
  "use strict";

  const CONFIG = {
    LIB_QC_DETAIL_PATH: "/ngs/library/retrieveQcWorkDetailForm.do",
    LOG_POPUP_PATH: "/ngs/log/retrieveLogBizRequestRegPopup.do",
    LIB_QC_DETAIL_API_URL: "/ngs/library/retrieveQcWorkDetails.do",
    ORDER_BASE_API_URL: "/ngs/order/retrieveOrdBaseInfo.do",
    LIB_QC_MENU_CD: "NGS120A05",
    BRIDGE_ID: "loh-lib-qc-sales-bridge",
    ORDER_CACHE_KEY: "lohLibQcSalesByOrderV1",
    ORDER_CACHE_TTL_MS: 30 * 60 * 1000,
    ORDER_RETRY_TIMES: 200,
    ORDER_RETRY_INTERVAL: 100,
    PENDING_VALUE: "__loh_lib_qc_pending__",
  };

  const STORAGE = {
    SALES_IDS_KEY: "salesLoginIds",
    SALES_IDS_TIME_KEY: "salesLoginIdsUpdatedAt",
    SALES_NAMES_KEY: "salesNames",
    SALES_NAMES_TIME_KEY: "salesNamesUpdatedAt",
    SALES_IDS_SESSION_KEY: "tmSalesLoginIds",
    SALES_IDS_SESSION_TIME_KEY: "tmSalesLoginIdsUpdatedAt",
    SALES_NAMES_SESSION_KEY: "tmSalesNames",
    SALES_NAMES_SESSION_TIME_KEY: "tmSalesNamesUpdatedAt",
    SALES_ORDER_SESSION_KEY: "lohLibQcSalesOrderNo",
  };

  if (window.__lohLibQcSalesPreviewLoaded) return;
  window.__lohLibQcSalesPreviewLoaded = true;

  let preparedOrderNo = "";
  let preparePromise = null;
  let highlightPulseTimer = null;

  function isOrderNo(value) {
    return /^HN\d{8,10}$/.test(String(value || "").trim());
  }

  function isLibQcDetailPage(targetWindow = window) {
    try {
      return targetWindow.location.pathname === CONFIG.LIB_QC_DETAIL_PATH;
    } catch (_) {
      return false;
    }
  }

  function getSourceWindow() {
    try {
      if (window.opener?.location?.origin === location.origin) return window.opener;
    } catch (_) {
      // Fall back to the current document when opener access is unavailable.
    }
    return window;
  }

  function getOrderNo(targetWindow = window) {
    try {
      const root = targetWindow.document;
      const candidates = [
        root.getElementById("logProcessTrgtId")?.value,
        root.getElementById("ordNo")?.value,
        root.getElementById("ordNo_t")?.textContent,
      ];
      return String(candidates.find(isOrderNo) || "").trim();
    } catch (_) {
      return "";
    }
  }

  async function waitForOrderNo(targetWindow = window) {
    for (let index = 0; index < CONFIG.ORDER_RETRY_TIMES; index += 1) {
      const ordNo = getOrderNo(targetWindow);
      if (ordNo) return ordNo;
      await new Promise((resolve) => setTimeout(resolve, CONFIG.ORDER_RETRY_INTERVAL));
    }
    return "";
  }

  async function readLimsJson(response) {
    if (!response.ok) throw new Error(`HTTP ${response.status} ${response.statusText}`);

    const buffer = await response.arrayBuffer();
    const bytes = new Uint8Array(buffer);
    const decoder = bytes.length > 1 && bytes[1] === 0
      ? new TextDecoder("utf-16le")
      : new TextDecoder("utf-8");
    const text = decoder.decode(buffer).replace(/^\uFEFF/, "").replace(/^\uFFFE/, "");

    try {
      return JSON.parse(text);
    } catch (_) {
      const objectText = text.match(/\{[\s\S]*\}/)?.[0];
      if (objectText) {
        try {
          return JSON.parse(objectText);
        } catch (_) {
          // Continue to the controlled error below.
        }
      }
      if (text.toLowerCase().includes("<html")) {
        throw new Error("로그인 세션이 만료되었을 수 있습니다.");
      }
      throw new Error("주문 기본정보 응답을 해석하지 못했습니다.");
    }
  }

  async function fetchOrderBaseInfo(ordNo) {
    const response = await fetch(CONFIG.ORDER_BASE_API_URL, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Requested-With": "XMLHttpRequest",
      },
      body: JSON.stringify({ dataSet: { undefined: {}, ordNo } }),
    });
    const data = await readLimsJson(response);
    if (!data?.result || typeof data.result !== "object") {
      throw new Error("주문 기본정보에서 Sales 정보를 찾지 못했습니다.");
    }
    return data.result;
  }

  function getWorkNo() {
    const queryValue = new URLSearchParams(location.search).get("workNo") || "";
    if (/^HNW[A-Z0-9]+$/.test(queryValue)) return queryValue;
    try {
      return String(document.getElementById("workNo")?.value || "").trim();
    } catch (_) {
      return "";
    }
  }

  async function fetchLibQcOrderNo(workNo) {
    // Match the form contract used by the live Lib QC page. Sending only
    // workNo can return HTTP 200 without qcWorkDetailBasic on some requests.
    const fieldNames = [
      "workNo", "libWshId", "libWshNm", "ordNo", "beforeOrdNo", "cmpnyCustNm",
      "poNo", "libWorkStepCd", "workBeginDttmHidden", "smplTotal", "srvcDomnCd",
      "imageWorkTypeCd", "userName", "natcode", "orderDttm", "pltfomCd", "markCd",
      "atchmnflNo", "allPassYn", "rptId", "custId", "pass", "fail", "hold",
      "natcodeNm", "nationGroupNm", "preSalesNm", "reslCocnrEmil", "ordPrgrStatCd",
      "ordAcpgDttm_text", "ordAcpgDttm", "workBeginDttm_text", "workBeginDttm",
      "workCmplDttm_text", "workCmplDttm", "userNm", "userId", "reportTitle",
      "reportComment", "menuCd",
    ];
    const form = fieldNames.map((name) => ({
      name,
      value: name === "workNo" ? workNo : (name === "menuCd" ? CONFIG.LIB_QC_MENU_CD : ""),
    }));
    const payload = { dataSet: { undefined: {}, frmQcWorkDetail: form } };
    const response = await fetch(CONFIG.LIB_QC_DETAIL_API_URL, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Requested-With": "XMLHttpRequest",
        "menuCd": CONFIG.LIB_QC_MENU_CD,
      },
      body: JSON.stringify(payload),
    });
    const data = await readLimsJson(response);
    const ordNo = String(data?.qcWorkDetailBasic?.ordNo || "").trim();
    if (!isOrderNo(ordNo)) throw new Error("Lib QC 작업정보에서 주문번호를 찾지 못했습니다.");
    return ordNo;
  }

  function salesSelection(result) {
    const postId = String(result.posaUserId || "").trim();
    const postName = String(result.posaUserNm || "").trim();
    const preId = String(result.prsaUserId || "").trim();
    const preName = String(result.prsaUserNm || "").trim();
    const source = postId || postName ? "post" : (preId || preName ? "pre" : "none");
    return {
      postId,
      postName,
      preId,
      preName,
      source,
      ids: [postId || preId].filter(Boolean),
      names: [postName || preName].filter(Boolean),
    };
  }

  function normalizeRecord(value) {
    if (!value || typeof value !== "object" || !isOrderNo(value.ordNo)) return null;
    const selection = value.selection;
    if (!selection || typeof selection !== "object") return null;
    return {
      ordNo: value.ordNo,
      updatedAt: Number(value.updatedAt) || 0,
      selection: {
        postId: String(selection.postId || ""),
        postName: String(selection.postName || ""),
        preId: String(selection.preId || ""),
        preName: String(selection.preName || ""),
        source: String(selection.source || "none"),
        ids: Array.isArray(selection.ids) ? selection.ids.map(String).filter(Boolean) : [],
        names: Array.isArray(selection.names) ? selection.names.map(String).filter(Boolean) : [],
      },
    };
  }

  function readOrderCache(ordNo) {
    let cache = GM_getValue(CONFIG.ORDER_CACHE_KEY, {});
    if (typeof cache === "string") {
      try { cache = JSON.parse(cache); } catch (_) { return null; }
    }
    const record = normalizeRecord(cache?.[ordNo]);
    if (!record || record.ordNo !== ordNo) return null;
    if (Date.now() - record.updatedAt > CONFIG.ORDER_CACHE_TTL_MS) return null;
    return record;
  }

  function writeOrderCache(record) {
    let cache = GM_getValue(CONFIG.ORDER_CACHE_KEY, {});
    if (typeof cache === "string") {
      try { cache = JSON.parse(cache); } catch (_) { cache = {}; }
    }
    if (!cache || typeof cache !== "object" || Array.isArray(cache)) cache = {};
    cache[record.ordNo] = record;

    for (const [ordNo, entry] of Object.entries(cache)) {
      if (!normalizeRecord(entry) || Date.now() - Number(entry.updatedAt || 0) > CONFIG.ORDER_CACHE_TTL_MS) {
        delete cache[ordNo];
      }
    }
    GM_setValue(CONFIG.ORDER_CACHE_KEY, cache);
  }

  function getSessionStorage(targetWindow) {
    try { return targetWindow.sessionStorage; } catch (_) { return null; }
  }

  function clearLegacySales(targetWindow = window, clearGlobal = true) {
    const storage = getSessionStorage(targetWindow);
    if (storage) {
      storage.removeItem(STORAGE.SALES_IDS_SESSION_KEY);
      storage.removeItem(STORAGE.SALES_IDS_SESSION_TIME_KEY);
      storage.removeItem(STORAGE.SALES_NAMES_SESSION_KEY);
      storage.removeItem(STORAGE.SALES_NAMES_SESSION_TIME_KEY);
      storage.removeItem(STORAGE.SALES_ORDER_SESSION_KEY);
    }
    if (clearGlobal) {
      const timestamp = new Date().toISOString();
      GM_setValue(STORAGE.SALES_IDS_KEY, "[]");
      GM_setValue(STORAGE.SALES_IDS_TIME_KEY, timestamp);
      GM_setValue(STORAGE.SALES_NAMES_KEY, "[]");
      GM_setValue(STORAGE.SALES_NAMES_TIME_KEY, timestamp);
    }
  }

  function upsertValueElement(root, id, tagName, value, useText) {
    let element = root.getElementById(id);
    if (!element) {
      element = root.createElement(tagName);
      element.id = id;
      if (tagName === "input") element.type = "hidden";
      root.getElementById(CONFIG.BRIDGE_ID)?.appendChild(element);
    }
    if (useText) element.textContent = value;
    else element.value = value;
  }

  function injectSalesBridge(targetWindow, ordNo, selection) {
    const root = targetWindow.document;
    let bridge = root.getElementById(CONFIG.BRIDGE_ID);
    if (!bridge) {
      bridge = root.createElement("div");
      bridge.id = CONFIG.BRIDGE_ID;
      bridge.hidden = true;
      (root.body || root.documentElement).appendChild(bridge);
    }
    bridge.dataset.ordNo = ordNo;
    bridge.dataset.salesSource = selection.source;
    bridge.dataset.ready = "true";

    upsertValueElement(root, "posaUserId", "input", selection.postId, false);
    upsertValueElement(root, "posaUserNm", "span", selection.postName, true);
    upsertValueElement(root, "prsaUserId", "input", selection.preId, false);
    upsertValueElement(root, "prsaUserNm", "span", selection.preName, true);
  }

  function installPendingBridge() {
    const install = () => {
      if (!document.documentElement || document.getElementById(CONFIG.BRIDGE_ID)) return false;
      const pendingSelection = {
        postId: CONFIG.PENDING_VALUE,
        postName: CONFIG.PENDING_VALUE,
        preId: "",
        preName: "",
        source: "pending",
        ids: [CONFIG.PENDING_VALUE],
        names: [CONFIG.PENDING_VALUE],
      };
      injectSalesBridge(window, "", pendingSelection);
      publishToExistingHighlight(window, "", pendingSelection);
      return true;
    };
    if (install()) return;
    const onReady = () => {
      if (install()) document.removeEventListener("readystatechange", onReady);
    };
    document.addEventListener("readystatechange", onReady);
  }

  function publishToExistingHighlight(targetWindow, ordNo, selection) {
    const timestamp = new Date().toISOString();
    const idsJson = JSON.stringify(selection.ids);
    const namesJson = JSON.stringify(selection.names);
    const storage = getSessionStorage(targetWindow);

    if (storage) {
      storage.setItem(STORAGE.SALES_IDS_SESSION_KEY, idsJson);
      storage.setItem(STORAGE.SALES_IDS_SESSION_TIME_KEY, timestamp);
      storage.setItem(STORAGE.SALES_NAMES_SESSION_KEY, namesJson);
      storage.setItem(STORAGE.SALES_NAMES_SESSION_TIME_KEY, timestamp);
      storage.setItem(STORAGE.SALES_ORDER_SESSION_KEY, ordNo);
    }

    GM_setValue(STORAGE.SALES_IDS_KEY, idsJson);
    GM_setValue(STORAGE.SALES_IDS_TIME_KEY, timestamp);
    GM_setValue(STORAGE.SALES_NAMES_KEY, namesJson);
    GM_setValue(STORAGE.SALES_NAMES_TIME_KEY, timestamp);
  }

  function clearVisibleHighlights() {
    document.querySelectorAll(".tm-org-highlight").forEach((element) => {
      element.classList.remove("tm-org-highlight");
    });
  }

  function triggerExistingHighlightNow() {
    const emit = () => {
      if (!document.documentElement) return false;
      const signal = document.createComment("loh-lib-qc-sales-ready");
      document.documentElement.appendChild(signal);
      signal.remove();
      return true;
    };
    if (!emit()) {
      document.addEventListener("readystatechange", emit, { once: true });
    }
    if (!highlightPulseTimer) {
      let attempts = 0;
      highlightPulseTimer = setInterval(() => {
        emit();
        if (document.querySelector(".tm-org-highlight") || ++attempts >= 25) {
          clearInterval(highlightPulseTimer);
          highlightPulseTimer = null;
        }
      }, 20);
    }
  }

  function applyRecord(targetWindow, record) {
    injectSalesBridge(targetWindow, record.ordNo, record.selection);
    publishToExistingHighlight(targetWindow, record.ordNo, record.selection);
  }

  async function prepareOrder(targetWindow, ordNo, forceRefresh = false) {
    if (!forceRefresh) {
      const cached = readOrderCache(ordNo);
      if (cached) {
        applyRecord(targetWindow, cached);
        return cached;
      }
    }

    const result = await fetchOrderBaseInfo(ordNo);
    const selection = salesSelection(result);
    const record = { ordNo, selection, updatedAt: Date.now() };
    writeOrderCache(record);
    applyRecord(targetWindow, record);
    return record;
  }

  function ensureDetailPrepared(ordNo) {
    if (preparedOrderNo === ordNo && preparePromise) return preparePromise;
    preparedOrderNo = ordNo;
    clearLegacySales(window, true);
    preparePromise = prepareOrder(window, ordNo, true).catch((error) => {
      clearLegacySales(window, true);
      if (preparedOrderNo === ordNo) preparePromise = null;
      throw error;
    });
    return preparePromise;
  }

  function installPmHighlightUiRemover() {
    GM_addStyle(".tm-org-ui{display:none!important}");
    const remove = () => {
      document.querySelectorAll(".tm-org-ui").forEach((element) => element.remove());
    };
    const observer = new MutationObserver(remove);
    let observing = false;
    const start = () => {
      remove();
      if (!observing && document.documentElement) {
        observing = true;
        observer.observe(document.documentElement, { childList: true, subtree: true });
      }
    };
    start();
    document.addEventListener("DOMContentLoaded", start, { once: true });

    // Covers userscript managers that start document-idle scripts after the
    // DOMContentLoaded listener above has already fired.
    let attempts = 0;
    const fallback = setInterval(() => {
      start();
      if (++attempts >= 100) clearInterval(fallback);
    }, 100);
  }

  function initializeDetailPage() {
    // Start before the LIMS page's own fnRetrieve call. The user-facing
    // Log Regist click is never intercepted or delayed.
    clearLegacySales(window, true);
    installPendingBridge();
    const prepare = (ordNo) => {
      if (!isOrderNo(ordNo)) return;
      ensureDetailPrepared(ordNo).catch((error) => {
        console.warn("[LIMS Org Highlight] Lib QC Sales 조회 실패", error);
      });
    };

    const workNo = getWorkNo();
    if (workNo) {
      fetchLibQcOrderNo(workNo).then(prepare).catch((error) => {
        console.warn("[LIMS Org Highlight] Job No 조기 조회 실패", error);
      });
    }

    waitForOrderNo().then(prepare).catch((error) => {
      console.warn("[LIMS Org Highlight] 페이지 주문번호 조회 실패", error);
    });
  }

  async function initializePopup(sourceWindow) {
    let ordNo = getOrderNo(sourceWindow) || getOrderNo(window);
    let cached = ordNo ? readOrderCache(ordNo) : null;

    // Never let the original highlighter consume a previous order's unkeyed cache.
    if (cached) {
      applyRecord(sourceWindow, cached);
    } else {
      clearLegacySales(sourceWindow, true);
      clearVisibleHighlights();
    }

    try {
      if (!ordNo) ordNo = await waitForOrderNo(sourceWindow);
      if (!ordNo) ordNo = await waitForOrderNo(window);
      if (!ordNo) throw new Error("Log Regist 팝업에서 현재 주문번호를 확인하지 못했습니다.");

      cached = cached || readOrderCache(ordNo);
      const record = cached || await prepareOrder(sourceWindow, ordNo, false);
      applyRecord(sourceWindow, record);
      clearVisibleHighlights();
      triggerExistingHighlightNow();
    } catch (error) {
      clearLegacySales(sourceWindow, true);
      clearVisibleHighlights();
      console.warn("[LIMS Org Highlight] Lib QC Sales 연결 실패", error);
    }
  }

  const isPopup = location.pathname === CONFIG.LOG_POPUP_PATH;
  if (isPopup) installPmHighlightUiRemover();

  if (isLibQcDetailPage()) {
    initializeDetailPage();
  } else if (isPopup) {
    const sourceWindow = getSourceWindow();
    if (sourceWindow !== window && isLibQcDetailPage(sourceWindow)) {
      initializePopup(sourceWindow);
    }
  }
})();
