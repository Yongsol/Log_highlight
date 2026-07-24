// ==UserScript==
// @name         LIMS Org Highlight (1/2 · Highlight Engine)
// @namespace    macrogen.lims.org.highlight
// @version      0.4.14-gf
// @description  Highlight Processing Dept. rows based on bundled org mapping with optional JSON/DB import
// @match        https://lims3.macrogen.com/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addStyle
// @grant        unsafeWindow
// @require      https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.2/sql-wasm.js
// @license      MIT
// ==/UserScript==

// NOTE: GreasyFork version uses @require for sql.js and does not inline any minified library.

(() => {
  "use strict";

  const ORG_MAP_KEY = "orgMap";
  const ORG_MAP_TIME_KEY = "orgMapUpdatedAt";
  const ORG_MAP_VERSION_KEY = "orgMapVersion";
  const ORG_MAP_SOURCE_KEY = "orgMapSource";
  const ORG_MAP_VERSION = 4;
  const SCRIPT_VERSION = "0.4.14-gf";
  const SALES_IDS_KEY = "salesLoginIds";
  const SALES_IDS_TIME_KEY = "salesLoginIdsUpdatedAt";
  const SALES_NAMES_KEY = "salesNames";
  const SALES_NAMES_TIME_KEY = "salesNamesUpdatedAt";
  const SALES_IDS_SESSION_KEY = "tmSalesLoginIds";
  const SALES_IDS_SESSION_TIME_KEY = "tmSalesLoginIdsUpdatedAt";
  const SALES_NAMES_SESSION_KEY = "tmSalesNames";
  const SALES_NAMES_SESSION_TIME_KEY = "tmSalesNamesUpdatedAt";
  const LOG_POPUP_PATH = "/ngs/log/retrieveLogBizRequestRegPopup.do";
  const BUNDLED_ORG_MAP_SOURCE = `bundled:${SCRIPT_VERSION}`;
  const BUNDLED_ORG_MAP =
/* BUNDLED_ORG_MAP:START */
{
  "loginIdToDepts": {},
  "nameToDepts": {
    "서정선": [
      "마크로젠"
    ],
    "정희두고문": [
      "마크로젠"
    ],
    "김종우위원": [
      "마크로젠"
    ],
    "양갑석고문": [
      "마크로젠"
    ],
    "윤세웅": [
      "마크로젠"
    ],
    "SuHong": [
      "Psomagen"
    ],
    "JoonhoRheeCFO": [
      "Psomagen"
    ],
    "DongJunKimDTCResearher": [
      "BI"
    ],
    "WonJunLim": [
      "BI"
    ],
    "HaeRyimJuGeneralManager": [
      "Accounting/HR"
    ],
    "SongYiLeeHRManager": [
      "Accounting/HR"
    ],
    "teddy.kim": [
      "Accounting/HR"
    ],
    "WonwooKim": [
      "IT"
    ],
    "ChangUkKimLabDirector": [
      "IT",
      "AI전략실",
      "AI TFT"
    ],
    "JungYoungParkGeneralManager": [
      "CES Lab"
    ],
    "SeonWookLee": [
      "NGS Lab"
    ],
    "JiWonLeeDirector": [
      "Clinical Service"
    ],
    "김형태": [
      "IR Department"
    ],
    "이현경": [
      "IR Department"
    ],
    "최지인IRAssociate": [
      "IR Department"
    ],
    "安光得/안광득": [
      "臨床事業本部(임상사업본부)",
      "臨床企画部門(임상기획부문)"
    ],
    "中野智紀/나카노토모노리部門長부문장": [
      "臨床営業部門(임상영업부문)",
      "臨床営業部(임상영업부)"
    ],
    "佐藤元彦/사토모토히코": [
      "臨床営業部(임상영업부)"
    ],
    "鶴見俊輔/츠루미슌스케": [
      "臨床営業部(임상영업부)"
    ],
    "河内寸未/카와우치스미部署長": [
      "臨床営業支援部(임상영업지원부)"
    ],
    "三上礼華/미카미레이카": [
      "臨床営業支援部(임상영업지원부)"
    ],
    "杉山詩織/스기야마시오리": [
      "臨床営業支援部(임상영업지원부)"
    ],
    "熊谷浩一/쿠마가이코이치部門長부문장": [
      "臨床技術部門(임상기술부문)",
      "ゲノム技術サービス部門(지놈기술서비스부문)"
    ],
    "杉山学/스기야마마나부部署長": [
      "臨床技術部(임상기술부)"
    ],
    "筒井悠理/츠츠이유리": [
      "臨床技術部(임상기술부)"
    ],
    "井上志香/이노우에시카/INOUESHIKA": [
      "臨床技術部(임상기술부)"
    ],
    "佐藤彩奈/사토아야나": [
      "臨床技術部(임상기술부)"
    ],
    "佐藤薫/사토카오루部署長": [
      "臨床企画部(임상기획부)"
    ],
    "寺内直樹/테라우치나오키": [
      "臨床企画部(임상기획부)"
    ],
    "森美知代/모리미치요": [
      "臨床企画部(임상기획부)"
    ],
    "鄭鏡湖/정경호CFO": [
      "経営支援本部(경영지원본부)",
      "経営管理部門(경영관리부문)"
    ],
    "総務人事部": [
      "総務・人事部(총무・인사부)"
    ],
    "中野美緒-나카노미오": [
      "総務・人事部(총무・인사부)"
    ],
    "郭鍾和/곽종화": [
      "総務・人事部(총무・인사부)"
    ],
    "岩間隆一郎/이와마류이치로": [
      "総務・人事部(총무・인사부)"
    ],
    "趙珉慶/조민경": [
      "総務・人事部(총무・인사부)"
    ],
    "経理財務部": [
      "経理・財務部(경리・재무부)"
    ],
    "申成美/신나루미部署長": [
      "経理・財務部(경리・재무부)"
    ],
    "菊地彩瑛/키쿠치사에": [
      "経理・財務部(경리・재무부)"
    ],
    "菅原未乃莉/스가와라미노리": [
      "経理・財務部(경리・재무부)"
    ],
    "長嶋千恵/나가시마치에": [
      "経理・財務部(경리・재무부)"
    ],
    "松浦太祐/마츠우라다이스케": [
      "経理・財務部(경리・재무부)"
    ],
    "金尚完/김상완": [
      "ゲノム事業本部(게놈사업본부)",
      "ゲノム 営業部門(지놈영업부문)"
    ],
    "近藤柚香/콘도오유우카": [
      "ゲノム技術サービス部門(지놈기술서비스부문)"
    ],
    "地下千裕/지게치히로部署長": [
      "技術サービス1部"
    ],
    "栗山奈恵/쿠리야마나에リーダー/": [
      "技術サービス1部"
    ],
    "土屋紀子/츠치야노리코": [
      "技術サービス1部"
    ],
    "竹本勝巳/타케모토카츠미リーダー/": [
      "技術サービス1部"
    ],
    "櫻井快樹/사쿠라이요시키": [
      "技術サービス1部"
    ],
    "横田愛永/요코타마나에": [
      "技術サービス1部"
    ],
    "柳森美貴/야나기모리미키": [
      "技術サービス1部"
    ],
    "三五春奈/상고하루나": [
      "技術サービス1部"
    ],
    "川口百恵/카와구치모모에": [
      "技術サービス1部"
    ],
    "児玉沙帆/코다마사호/KODAMASAHO": [
      "技術サービス1部"
    ],
    "城間喜久SHIROMAKIRAKU시로마키라쿠": [
      "技術サービス1部"
    ],
    "大島裕希/오오시마유우키部署長": [
      "技術サービス2部"
    ],
    "松永祥孟/마츠나가쇼마": [
      "チーム1"
    ],
    "富樫遼太/토가시료타": [
      "チーム1"
    ],
    "加藤賀也/카토오카야": [
      "チーム1"
    ],
    "渡邉紅実/와타나베쿠미リーダー/": [
      "チーム2"
    ],
    "及川大翔/오이카와히로토": [
      "チーム2"
    ],
    "中村英聖/나카무라히데키요": [
      "チーム2"
    ],
    "七久保洋貴/나나쿠보히로키": [
      "チーム2"
    ],
    "山下未華/야마시타미카部署長": [
      "受託管理1部(수탁관리1부)"
    ],
    "渡邊里奈/와타나베리나": [
      "受託管理1部(수탁관리1부)"
    ],
    "上田香織/우에다카오리": [
      "受託管理1部(수탁관리1부)"
    ],
    "山石敬子/야마이시케이코": [
      "受託管理1部(수탁관리1부)"
    ],
    "孫慧珍/손혜진社員/": [
      "受託管理1部(수탁관리1부)"
    ],
    "宗形尚美/무네카타나오미": [
      "受託管理1部(수탁관리1부)"
    ],
    "大場みゆき/오오바미유키": [
      "受託管理1部(수탁관리1부)"
    ],
    "髙取未菜/타카토리미나部署長": [
      "受託管理2部(수탁관리2부)"
    ],
    "金昭眞/김소진": [
      "受託管理2部(수탁관리2부)"
    ],
    "賀持碧乃-/카모치타마노": [
      "受託管理2部(수탁관리2부)"
    ],
    "文野綾音/후미노아야네": [
      "受託管理2部(수탁관리2부)"
    ],
    "宅間芙実/타쿠마후미": [
      "受託管理2部(수탁관리2부)"
    ],
    "藤村萌美/후지무라메구미": [
      "受託管理2部(수탁관리2부)"
    ],
    "瓜生央大/우류오타部署長": [
      "営業1部"
    ],
    "船山那海/후나야마나미": [
      "営業1部"
    ],
    "飯島択郎/이이지마타쿠로": [
      "営業1部"
    ],
    "篠原由佳梨/시노하라유카리": [
      "営業1部"
    ],
    "山﨑翔太/야마자키쇼타": [
      "営業1部"
    ],
    "神田海優KANDAKAIYU칸다카이유": [
      "営業1部"
    ],
    "高橋翼/타카하시츠바사部署長": [
      "営業2部"
    ],
    "渡邊亮介/와타나베료스케": [
      "営業2部"
    ],
    "小林正明/고바야시마사아키部門長부문장": [
      "ゲノム情報サービス部門(지놈정보서비스부문)",
      "BI部(BI부)",
      "情報支援部(정보지원부)"
    ],
    "大久保卓/오오쿠보타카시": [
      "BI部(BI부)"
    ],
    "三原良太/미하라료타": [
      "BI部(BI부)"
    ],
    "高橋良広/타카하시요시히로": [
      "BI部(BI부)"
    ],
    "山中海/야마나카카이": [
      "BI部(BI부)"
    ],
    "川越晃治/카와고에코지": [
      "情報支援部(정보지원부)"
    ],
    "押田雅也/오시다마사야": [
      "情報支援部(정보지원부)"
    ],
    "山路恵多/야마지케이타代表/": [
      "KEAN Health Corp."
    ],
    "mailtest": [
      "KEAN Health Corp."
    ],
    "水本歩/미즈모토아유미CMO/": [
      "Marketing div."
    ],
    "兪炳珠/유병주": [
      "Marketing div."
    ],
    "齋藤孝太朗/사이토우코타로우": [
      "Marketing div."
    ],
    "緒方奨馬/오가타쇼마": [
      "Marketing div."
    ],
    "深見尚生/후카미나오키": [
      "Marketing div."
    ],
    "李知炫/이지현": [
      "Marketing div."
    ],
    "西ヶ谷美月/니시가야미즈키": [
      "Marketing div."
    ],
    "濱﨑友樹/하마자키유우키": [
      "Marketing div."
    ],
    "塚本若菜/츠카모토와카나": [
      "Marketing div."
    ],
    "校條映美子/멘죠에미코": [
      "Marketing div."
    ],
    "山本真由美-야마모토마유미": [
      "Customer Solution div."
    ],
    "田村香里/타무라카오리": [
      "Customer Solution div."
    ],
    "佐々木一幾/사사키카즈키": [
      "GA & Accounting div."
    ],
    "坂詰愛香/사카즈메마나카": [
      "GA & Accounting div."
    ],
    "정현용": [
      "싱가포르법인"
    ],
    "BernardPehQiuHuiLabTechnician": [
      "싱가포르법인"
    ],
    "이동훈Director": [
      "싱가포르법인"
    ],
    "LimSiewHoonJoyceSeniorInsideSalesExecutive": [
      "싱가포르법인"
    ],
    "RachaelAmeliaNGS/CESLabTechnician": [
      "싱가포르법인"
    ],
    "김주성": [
      "싱가포르법인"
    ],
    "KimSieunAccountant": [
      "싱가포르법인"
    ],
    "KwongSoonTeckGabrielNGS/CESLabTechnician": [
      "싱가포르법인"
    ],
    "AnvayNiranjanBhate": [
      "싱가포르법인"
    ],
    "KohJiaMingNGS/CESLabTechnician": [
      "싱가포르법인"
    ],
    "KangWenLynnSeniorProductSpecialist": [
      "싱가포르법인"
    ],
    "SitiMaisarahBinteJumaatNGS/CESLabTechnician": [
      "싱가포르법인"
    ],
    "OngSiYiCESLabTechnician": [
      "싱가포르법인"
    ],
    "GaoLixinProductSpecialist": [
      "싱가포르법인"
    ],
    "AlbertXiaoHanLab": [
      "싱가포르법인"
    ],
    "유승준": [
      "유럽법인"
    ],
    "김봉조": [
      "유럽법인"
    ],
    "강경미CFO": [
      "유럽법인",
      "BA Dept."
    ],
    "RumerLulofs": [
      "HR Team"
    ],
    "HR[합의계정]": [
      "HR Team"
    ],
    "유승열": [
      "Finance Team"
    ],
    "MellisaStefani": [
      "Finance Team"
    ],
    "정온유": [
      "Finance Team"
    ],
    "배서휘": [
      "Finance Team"
    ],
    "Purchasing[합의계정]": [
      "Finance Team"
    ],
    "문형원Hyoungwon": [
      "IT Team"
    ],
    "이종현": [
      "CES Sales Dept."
    ],
    "LucaCervetti": [
      "Sales",
      "Milan Genom Center"
    ],
    "KristínaMelicherová": [
      "Sales"
    ],
    "DanieleTraversa": [
      "Sales",
      "Milan Genom Center"
    ],
    "DevinCetin": [
      "Post Sales"
    ],
    "WitneyEmmanuelLaizer": [
      "Post Sales"
    ],
    "JoannaPaterczyk-Masny": [
      "Post Sales"
    ],
    "JianGeorgeChong": [
      "Post Sales"
    ],
    "HanyaHe": [
      "Post Sales"
    ],
    "이나은전임연구원": [
      "CES Lab"
    ],
    "GabrielleSkitek전임연구원": [
      "Team 1"
    ],
    "문승리연구원": [
      "Team 1"
    ],
    "MahtabForoughi연구원": [
      "Team 1"
    ],
    "강민현전임연구원": [
      "Team 1"
    ],
    "EduardoDanielMoralesBecerra전임연구원": [
      "Team 2"
    ],
    "김영훈연구원": [
      "Team 2"
    ],
    "JohnFigueiraHasbun연구원": [
      "Team 2"
    ],
    "MariaTakla연구원": [
      "Team 2"
    ],
    "GabrielePietrapiana전임연구원": [
      "Genome Centers",
      "Milan Genom Center"
    ],
    "YuZhao전임연구원": [
      "Genome Centers"
    ],
    "LucaCattaneo전임연구원": [
      "Genome Centers",
      "Milan Genom Center"
    ],
    "RemigArnak": [
      "NGS Sales Dept."
    ],
    "MazenSarhan": [
      "Regional 1"
    ],
    "FelixTomasLundberg": [
      "Regional 1"
    ],
    "CasDuivenvoorden": [
      "Regional 2"
    ],
    "HabibBouazzi": [
      "Regional 3"
    ],
    "MehdiAitDjoudiOufella": [
      "Regional 3"
    ],
    "AndreaViglino": [
      "Regional 4"
    ],
    "WalterMancino": [
      "Regional 4"
    ],
    "LucyBarnsby-Greer": [
      "Regional 5"
    ],
    "LoHaeHyonCha": [
      "Regional 5"
    ],
    "AuroraGlandi": [
      "Marketing Team"
    ],
    "JulianaDelmonti": [
      "NGS PM Dept.",
      "PM2 Team"
    ],
    "IsabellaMura": [
      "QA TEAM"
    ],
    "DimitrisAntonoglou": [
      "PM1 Team"
    ],
    "MarkORourke": [
      "PM1 Team"
    ],
    "서민수": [
      "PM1 Team"
    ],
    "XinhaoRuan": [
      "PM1 Team"
    ],
    "RiyaJotwani": [
      "PM2 Team"
    ],
    "윤하민": [
      "PM2 Team"
    ],
    "SharonWaskito": [
      "PM2 Team"
    ],
    "IdaSoesanti": [
      "Billing Team"
    ],
    "PanditoKaton": [
      "Billing Team"
    ],
    "국준호책임연구원": [
      "NGS Lab Dept."
    ],
    "AidaDanesh연구원": [
      "Team 1"
    ],
    "VanessaEisnerová연구원": [
      "Team 1"
    ],
    "ZynabMohammad연구원": [
      "Team 1"
    ],
    "최이진연구원": [
      "Team 2"
    ],
    "StéphanieSloothaak연구원": [
      "Team 2"
    ],
    "박건화책임연구원": [
      "Team 3"
    ],
    "전혜정선임연구원": [
      "Team 3"
    ],
    "AlessiaManassero연구원": [
      "Team 3"
    ],
    "김종범": [
      "BI Dept."
    ],
    "SimoneCampagna": [
      "BI Dept."
    ],
    "AroaQuintanaRomero": [
      "BI Dept."
    ],
    "ChiaraCifalino": [
      "Milan Genom Center"
    ],
    "차승헌상무이사/지": [
      "스페인지사"
    ],
    "SaraHuinMarce": [
      "스페인지사"
    ],
    "EUNKYONGRHEEMUN": [
      "스페인지사"
    ],
    "CeliaLópezGómez": [
      "스페인지사"
    ],
    "IriaLauraMartínezGarcía": [
      "스페인지사"
    ],
    "GuillermoMoraCollado": [
      "스페인지사"
    ],
    "CarlosRaymundo": [
      "스페인지사"
    ],
    "AinaraGonzlezBonilla": [
      "스페인지사"
    ],
    "정현주Lab": [
      "CES Dept"
    ],
    "VeronicaChaparroLab": [
      "CES Dept"
    ],
    "CarlotaCosoSerrano연구원": [
      "CES Dept"
    ],
    "AlbaSánchezDomínguez": [
      "CES Dept"
    ],
    "김재희재무": [
      "칠레지사"
    ],
    "XimenaMartinezMuñoz": [
      "칠레지사"
    ],
    "CamilaToledo": [
      "칠레지사"
    ],
    "FranciscoGonzalezWistuba": [
      "칠레지사"
    ],
    "이응룡": [
      "영업총괄"
    ],
    "신상흠": [
      "글로벌지놈센터",
      "특수사업부문"
    ],
    "최태우": [
      "글로벌지놈영업부문",
      "AI TFT"
    ],
    "이경선": [
      "글로벌지놈영업부"
    ],
    "어경진": [
      "중동영업팀"
    ],
    "이길명": [
      "중동영업팀"
    ],
    "안가영": [
      "중동영업팀"
    ],
    "김해리": [
      "중동영업팀"
    ],
    "하원식": [
      "아시아대양주영업팀"
    ],
    "복정": [
      "아시아대양주영업팀"
    ],
    "아비룹사하": [
      "아시아대양주영업팀"
    ],
    "김현주": [
      "아시아대양주영업팀"
    ],
    "김지우": [
      "아시아대양주영업팀"
    ],
    "함지원": [
      "아시아대양주영업팀"
    ],
    "이선우": [
      "중남미영업팀"
    ],
    "이준표": [
      "중남미영업팀"
    ],
    "장민서": [
      "중남미영업팀"
    ],
    "송희정": [
      "중남미영업팀"
    ],
    "김혜선": [
      "중남미영업팀"
    ],
    "박윤지": [
      "글로벌Array영업팀"
    ],
    "김다훈": [
      "글로벌Array영업팀"
    ],
    "손선영": [
      "글로벌영업관리부"
    ],
    "김아람": [
      "글로벌영업관리팀"
    ],
    "김란희": [
      "글로벌영업관리팀"
    ],
    "이다슬": [
      "글로벌영업관리팀"
    ],
    "한은성": [
      "글로벌영업관리팀"
    ],
    "박지나": [
      "글로벌영업지원부"
    ],
    "이지선": [
      "해외법인/지사지원팀"
    ],
    "전나영": [
      "해외법인/지사지원팀"
    ],
    "최유미": [
      "해외법인/지사지원팀"
    ],
    "신혜연": [
      "해외법인/지사지원팀"
    ],
    "김다예": [
      "해외법인/지사지원팀"
    ],
    "홍유빈": [
      "본사글로벌지원팀"
    ],
    "이주현": [
      "본사글로벌지원팀"
    ],
    "이진미": [
      "본사글로벌지원팀"
    ],
    "박슬비": [
      "본사글로벌지원팀"
    ],
    "한주희": [
      "본사글로벌지원팀"
    ],
    "오창근": [
      "수도권지놈영업부문"
    ],
    "김도완": [
      "수도권NGS영업부"
    ],
    "박성수": [
      "NGS-TF팀"
    ],
    "송창구": [
      "NGS-TF팀"
    ],
    "황소원": [
      "NGS-TF팀"
    ],
    "한달무리": [
      "NGS영업1팀",
      "특수사업부문"
    ],
    "신지현": [
      "NGS영업1팀"
    ],
    "정주영": [
      "NGS영업1팀"
    ],
    "김건욱": [
      "NGS영업1팀"
    ],
    "김민동": [
      "NGS영업1팀"
    ],
    "왕태훈": [
      "NGS영업2팀"
    ],
    "조현희": [
      "NGS영업2팀"
    ],
    "안재경": [
      "NGS영업2팀"
    ],
    "전진연": [
      "수도권CES영업부"
    ],
    "최규하": [
      "CES/Oligo영업1팀"
    ],
    "하상웅": [
      "CES/Oligo영업1팀"
    ],
    "장석현": [
      "CES/Oligo영업1팀"
    ],
    "유주연": [
      "CES/Oligo영업1팀"
    ],
    "윤방열": [
      "CES/Oligo영업2팀"
    ],
    "김태준": [
      "CES/Oligo영업2팀"
    ],
    "한상준": [
      "CES/Oligo영업2팀"
    ],
    "김지헌": [
      "CES/Oligo영업2팀"
    ],
    "박지은": [
      "단백체TFT"
    ],
    "박현서": [
      "단백체TFT"
    ],
    "진현동": [
      "국내Array영업부"
    ],
    "김황민": [
      "국내Array영업부"
    ],
    "강수빈": [
      "국내Array영업부"
    ],
    "허연정": [
      "국내영업관리부"
    ],
    "김가희": [
      "관리1팀"
    ],
    "김태경": [
      "관리1팀"
    ],
    "박종휘": [
      "관리2팀"
    ],
    "박재형": [
      "관리2팀"
    ],
    "함유진": [
      "관리2팀"
    ],
    "유리주": [
      "관리2팀"
    ],
    "안지선": [
      "PM관리부"
    ],
    "양혜연": [
      "PM1팀"
    ],
    "이윤정": [
      "PM1팀"
    ],
    "민지선": [
      "PM1팀"
    ],
    "이정진": [
      "PM1팀"
    ],
    "남한솔": [
      "PM1팀"
    ],
    "유현지": [
      "PM1팀"
    ],
    "한정선": [
      "PM2팀"
    ],
    "서민지": [
      "PM2팀"
    ],
    "이장영": [
      "PM2팀"
    ],
    "홍정은": [
      "PM2팀"
    ],
    "차원경": [
      "PM2팀"
    ],
    "김형준": [
      "물류팀"
    ],
    "정예림": [
      "물류팀"
    ],
    "특수사업": [
      "특수사업부문"
    ],
    "이형일": [
      "NGS수행부문"
    ],
    "한상미": [
      "NGS수행1부"
    ],
    "최유리": [
      "기기운영팀"
    ],
    "김정빈": [
      "기기운영팀"
    ],
    "정윤주": [
      "기기운영팀"
    ],
    "안지연": [
      "기기운영팀"
    ],
    "최은진": [
      "기기운영팀"
    ],
    "정예린": [
      "기기운영팀"
    ],
    "김혜곤": [
      "프로젝트수행팀"
    ],
    "최성규": [
      "프로젝트수행팀"
    ],
    "김정남": [
      "프로젝트수행팀"
    ],
    "김현철": [
      "시약생산팀"
    ],
    "이수형": [
      "NGS수행2부",
      "핵심공정팀"
    ],
    "조성진": [
      "핵심공정팀"
    ],
    "김동선": [
      "핵심공정팀"
    ],
    "이평안": [
      "핵심공정팀"
    ],
    "전미연": [
      "핵심공정팀"
    ],
    "김재응": [
      "핵심공정팀"
    ],
    "김명호": [
      "핵심공정팀"
    ],
    "양희범": [
      "핵심공정팀"
    ],
    "이진아": [
      "핵심공정팀"
    ],
    "백곤": [
      "WGS수행팀",
      "NGS QA팀"
    ],
    "김정원": [
      "WGS수행팀"
    ],
    "주이제": [
      "WGS수행팀"
    ],
    "송효정": [
      "WGS수행팀"
    ],
    "조현아": [
      "WGS수행팀"
    ],
    "장주영": [
      "WGS수행팀"
    ],
    "최나영": [
      "WTS수행팀"
    ],
    "심서우": [
      "WTS수행팀"
    ],
    "한혜경": [
      "WTS수행팀"
    ],
    "오혜리": [
      "WTS수행팀"
    ],
    "차하연": [
      "WTS수행팀"
    ],
    "박현철": [
      "WTS수행팀"
    ],
    "박승환": [
      "WES수행팀"
    ],
    "김문연": [
      "WES수행팀"
    ],
    "김지범": [
      "WES수행팀"
    ],
    "노기성": [
      "WES수행팀"
    ],
    "박한솔": [
      "WES수행팀",
      "AI TFT"
    ],
    "이경희": [
      "NGS수행3부",
      "Meta수행팀"
    ],
    "이용우": [
      "Meta수행팀"
    ],
    "박수지": [
      "Meta수행팀"
    ],
    "정아람": [
      "Meta수행팀"
    ],
    "김현아": [
      "Meta수행팀",
      "CES응용1팀",
      "Risk&Compliance"
    ],
    "안효재": [
      "Meta수행팀"
    ],
    "장효석": [
      "Meta수행팀"
    ],
    "김재형": [
      "LRS수행팀",
      "NGS QA팀"
    ],
    "김성희": [
      "LRS수행팀"
    ],
    "김효진": [
      "LRS수행팀"
    ],
    "류재규": [
      "LRS수행팀"
    ],
    "홍상현": [
      "LRS수행팀"
    ],
    "소정수": [
      "CES QA팀",
      "CES응용서비스부",
      "CES응용1팀"
    ],
    "윤선민": [
      "CES QA팀",
      "CES수행1부"
    ],
    "김용진": [
      "세종지놈센터"
    ],
    "이중배": [
      "세종NGS영업부문"
    ],
    "남다은": [
      "세종NGS영업1부",
      "사업개발실"
    ],
    "김다혜": [
      "세종NGS영업1팀"
    ],
    "노승우": [
      "세종NGS영업1팀"
    ],
    "차효원": [
      "세종NGS영업1팀"
    ],
    "김종호": [
      "세종NGS영업2부"
    ],
    "정용훈": [
      "세종NGS영업2팀"
    ],
    "김준곤": [
      "세종NGS영업2팀"
    ],
    "김대인": [
      "세종NGS영업2팀"
    ],
    "양지은": [
      "세종NGS영업2팀"
    ],
    "김한울": [
      "세종NGS영업3팀"
    ],
    "김상욱": [
      "세종NGS영업3팀"
    ],
    "이인령": [
      "세종NGS영업3팀"
    ],
    "방주일": [
      "세종CES/Oligo영업부문"
    ],
    "최천웅": [
      "세종CES/Oligo영업부"
    ],
    "조경준": [
      "세종CES/Oligo영업1팀"
    ],
    "김장혁": [
      "세종CES/Oligo영업1팀"
    ],
    "임창민": [
      "세종CES/Oligo영업1팀"
    ],
    "조국희": [
      "세종CES/Oligo영업2팀"
    ],
    "유종현": [
      "세종CES/Oligo영업2팀"
    ],
    "김태호": [
      "세종CES/Oligo영업2팀"
    ],
    "김남희": [
      "세종CES/Oligo영업2팀"
    ],
    "주지현": [
      "사업개발실",
      "특수영업부문"
    ],
    "유헌달": [
      "CES수행부문"
    ],
    "서인덕": [
      "CES운영1팀"
    ],
    "최준혁": [
      "CES운영1팀"
    ],
    "안정효": [
      "CES운영1팀"
    ],
    "김수아": [
      "CES운영1팀",
      "CES운영2팀"
    ],
    "이승령": [
      "CES운영1팀"
    ],
    "정현수": [
      "CES공정1팀"
    ],
    "김미경": [
      "CES공정1팀"
    ],
    "이지은": [
      "CES공정1팀",
      "Exome분석부"
    ],
    "오정원": [
      "CES공정1팀"
    ],
    "허은지": [
      "CES공정1팀"
    ],
    "김선혜": [
      "CES수행2부"
    ],
    "오정연": [
      "CES운영2팀"
    ],
    "황희은": [
      "CES운영2팀"
    ],
    "신지민": [
      "CES운영2팀"
    ],
    "부재현": [
      "CES운영2팀"
    ],
    "서우주": [
      "CES운영2팀"
    ],
    "김서영": [
      "CES공정2팀"
    ],
    "김현진": [
      "CES공정2팀"
    ],
    "이병희": [
      "CES공정2팀"
    ],
    "노경서": [
      "CES공정2팀"
    ],
    "송은혜": [
      "CES공정2팀"
    ],
    "정경주": [
      "CES공정2팀"
    ],
    "이지원": [
      "CES공정2팀"
    ],
    "임현영": [
      "CES응용1팀"
    ],
    "전태진": [
      "CES응용1팀"
    ],
    "송수빈": [
      "CES응용1팀"
    ],
    "이유나": [
      "CES응용1팀"
    ],
    "김완희": [
      "CES응용2팀"
    ],
    "주희": [
      "CES응용2팀"
    ],
    "최희재": [
      "CES응용2팀"
    ],
    "이동섭": [
      "CES응용2팀"
    ],
    "김지영": [
      "CES응용2팀"
    ],
    "박소유": [
      "CES응용2팀"
    ],
    "정경원": [
      "GeneService부"
    ],
    "김지연": [
      "GeneService부"
    ],
    "김하은": [
      "GeneService부"
    ],
    "정나리": [
      "GeneService부"
    ],
    "안소현": [
      "GeneService부"
    ],
    "송지연": [
      "GeneService부"
    ],
    "김예은": [
      "GeneService부"
    ],
    "양준혁": [
      "GeneService부"
    ],
    "이정은": [
      "GeneService부"
    ],
    "조정현": [
      "Array수행부문"
    ],
    "김지혜": [
      "바이오칩(연)수행부"
    ],
    "안수인": [
      "바이오칩(연)수행부"
    ],
    "김혜련": [
      "바이오칩(연)수행부"
    ],
    "원미나": [
      "바이오칩(연)수행부"
    ],
    "정미랑": [
      "바이오칩(연)수행부"
    ],
    "채민지": [
      "바이오칩(연)수행부"
    ],
    "성진송": [
      "바이오칩(연)수행부"
    ],
    "이현의": [
      "바이오칩(연)수행부"
    ],
    "김희경": [
      "바이오칩(연)수행부"
    ],
    "이도원": [
      "개인지놈수행부",
      "실험공정팀",
      "AI TFT"
    ],
    "추원곤": [
      "DNA추출공정팀"
    ],
    "유가영": [
      "DNA추출공정팀"
    ],
    "정정연": [
      "DNA추출공정팀"
    ],
    "이푸름": [
      "DNA추출공정팀"
    ],
    "박근모": [
      "실험공정팀"
    ],
    "박주희": [
      "실험공정팀",
      "Design"
    ],
    "임세라": [
      "실험공정팀"
    ],
    "전혜원": [
      "실험공정팀"
    ],
    "김형석": [
      "SingleCell사업부문"
    ],
    "공진선": [
      "SingleCell사업부"
    ],
    "박건일": [
      "SingleCell사업부"
    ],
    "김솔비": [
      "SingleCell사업부"
    ],
    "이동현": [
      "SingleCell사업부"
    ],
    "최자현": [
      "SingleCell사업부"
    ],
    "곽미선": [
      "SingleCell수행부"
    ],
    "박혜진": [
      "SingleCell수행부"
    ],
    "송문용": [
      "SingleCell수행부"
    ],
    "조세린": [
      "SingleCell수행부"
    ],
    "이사라": [
      "SingleCell수행부"
    ],
    "심소진": [
      "SingleCell수행부"
    ],
    "우제영": [
      "SingleCell분석부"
    ],
    "허지혜": [
      "SingleCell분석부",
      "AI TFT"
    ],
    "박인균": [
      "SingleCell분석부"
    ],
    "김건태": [
      "META사업부문",
      "META영업부"
    ],
    "이혜진": [
      "META영업팀"
    ],
    "김재홍": [
      "META영업팀"
    ],
    "서지원": [
      "META영업팀"
    ],
    "유의상": [
      "META영업팀"
    ],
    "김재연": [
      "세종META영업팀"
    ],
    "이성민": [
      "세종META영업팀"
    ],
    "윤선미": [
      "META분석/개발부"
    ],
    "신자영": [
      "META분석팀"
    ],
    "조아라": [
      "META분석팀"
    ],
    "안석현": [
      "META분석팀"
    ],
    "김태윤": [
      "META분석팀"
    ],
    "이장헌": [
      "META분석팀"
    ],
    "장학기": [
      "META분석팀"
    ],
    "김민정": [
      "META분석팀",
      "더바이옴분석팀",
      "관리회계팀"
    ],
    "김소영": [
      "META분석팀"
    ],
    "임세은": [
      "META분석팀"
    ],
    "장혜진": [
      "META영업관리부"
    ],
    "이효정": [
      "META영업관리부"
    ],
    "김민성": [
      "Oligo사업부문"
    ],
    "김대위": [
      "Oligo기술서비스부"
    ],
    "공민석": [
      "Oligo수행1팀"
    ],
    "김선우": [
      "Oligo수행1팀"
    ],
    "최중원": [
      "Oligo수행1팀"
    ],
    "박시애": [
      "Oligo수행1팀"
    ],
    "양종민": [
      "Oligo수행1팀"
    ],
    "김태성": [
      "Oligo수행2팀"
    ],
    "김인중": [
      "Oligo수행2팀"
    ],
    "김가영": [
      "Oligo수행2팀"
    ],
    "배소영": [
      "Oligo수행2팀"
    ],
    "정수민": [
      "Oligo수행3팀"
    ],
    "이호영": [
      "Oligo수행3팀"
    ],
    "모근영": [
      "Oligo수행3팀"
    ],
    "김주환": [
      "Oligo수행3팀"
    ],
    "박제현": [
      "Oligo수행3팀"
    ],
    "하현주": [
      "Oligo응용서비스부",
      "Oligo QA팀"
    ],
    "구지은": [
      "Oligo응용서비스부"
    ],
    "김혜빈": [
      "Oligo응용서비스부"
    ],
    "박고은": [
      "Oligo응용서비스부"
    ],
    "석예령": [
      "Oligo응용서비스부"
    ],
    "이민주": [
      "Oligo응용서비스부",
      "Statistics/Epi분석부",
      "내부회계관리부"
    ],
    "이연정": [
      "Oligo응용서비스부"
    ],
    "김홍석": [
      "임상지놈사업본부",
      "더바이옴개발부문",
      "임상지놈사업부문"
    ],
    "황인욱": [
      "더바이옴영업부문",
      "임상영업부"
    ],
    "임승진": [
      "더바이옴영업부문"
    ],
    "박창민": [
      "더바이옴영업부문"
    ],
    "박인순": [
      "더바이옴영업부문"
    ],
    "최설인": [
      "더바이옴영업부문"
    ],
    "이동완": [
      "더바이옴개발부문"
    ],
    "임창임": [
      "더바이옴개발부문"
    ],
    "김인선": [
      "더바이옴개발부문"
    ],
    "임현정": [
      "더바이옴개발부문"
    ],
    "오미희": [
      "더바이옴개발부문"
    ],
    "김민진": [
      "더바이옴개발부문"
    ],
    "김한주": [
      "개인지놈병원영업부문"
    ],
    "장익준": [
      "개인지놈병원영업부"
    ],
    "김용준": [
      "개인지놈병원영업부"
    ],
    "박주은": [
      "개인지놈병원영업부"
    ],
    "사공보름": [
      "임상영업부"
    ],
    "박윤주": [
      "임상영업부"
    ],
    "이화안": [
      "임상영업부"
    ],
    "문예원": [
      "임상영업부"
    ],
    "나지운": [
      "임상수행부"
    ],
    "김은지": [
      "임상수행1팀"
    ],
    "전소현": [
      "임상수행1팀"
    ],
    "김지현": [
      "임상수행2팀"
    ],
    "백가현": [
      "임상수행2팀"
    ],
    "김용남": [
      "임상분석부"
    ],
    "최진아": [
      "임상분석부"
    ],
    "남대근": [
      "임상분석부"
    ],
    "강선화": [
      "개인지놈사업본부",
      "젠톡S사업TF"
    ],
    "김지한": [
      "플랫폼개발부문",
      "서비스개발1부",
      "AI TFT"
    ],
    "이동수": [
      "서비스개발1부"
    ],
    "김태웅": [
      "서비스개발1부"
    ],
    "김동하": [
      "서비스개발1부"
    ],
    "박지훈": [
      "서비스개발1부"
    ],
    "김남철": [
      "서비스개발1부",
      "AI전략실",
      "AI TFT"
    ],
    "반현오": [
      "서비스개발2부"
    ],
    "전재경": [
      "서비스개발2부"
    ],
    "이상훈": [
      "서비스개발2부"
    ],
    "김경하": [
      "서비스개발2부"
    ],
    "김주삼": [
      "개인지놈영업/마케팅부문"
    ],
    "오세민": [
      "개인지놈영업/마케팅부문"
    ],
    "전슬기": [
      "개인지놈영업/마케팅부문"
    ],
    "모정원": [
      "개인지놈영업/마케팅부문"
    ],
    "이희신": [
      "개인지놈영업/마케팅부문"
    ],
    "유준영": [
      "개인지놈영업/마케팅부문"
    ],
    "서순정": [
      "상품개발부문"
    ],
    "정가을": [
      "상품개발부"
    ],
    "안지우": [
      "상품개발부"
    ],
    "연정하": [
      "상품개발부"
    ],
    "손의숙": [
      "젠톡S사업TF",
      "전사인증관리부문"
    ],
    "마성원": [
      "모델동물사업부문"
    ],
    "이성연": [
      "GEM분자생물분석부"
    ],
    "김효주": [
      "GEM분자생물분석부"
    ],
    "이다솜": [
      "GEM분자생물분석부"
    ],
    "이주희": [
      "GEM분자생물분석부"
    ],
    "조범준": [
      "GEM미세주입부"
    ],
    "한승훈": [
      "미세주입팀"
    ],
    "이지민": [
      "미세주입팀"
    ],
    "장은수": [
      "미세주입팀"
    ],
    "전상준": [
      "미세주입팀"
    ],
    "오상호": [
      "GEM시설관리부"
    ],
    "신우진": [
      "GEM기술영업부"
    ],
    "이용규": [
      "GEM기술영업부"
    ],
    "김창훈": [
      "기술총괄"
    ],
    "김재현": [
      "정보지원부문"
    ],
    "정필한": [
      "정보관리부",
      "정보관리2팀"
    ],
    "정보관리[결재계정]": [
      "정보관리부"
    ],
    "오지예": [
      "정보관리1팀"
    ],
    "송재성": [
      "정보관리1팀"
    ],
    "정동기": [
      "정보관리1팀"
    ],
    "최지은": [
      "정보관리1팀"
    ],
    "오진석": [
      "정보관리1팀"
    ],
    "김동환": [
      "정보관리2팀"
    ],
    "권연주": [
      "정보관리2팀"
    ],
    "김소연": [
      "정보관리2팀",
      "재무팀"
    ],
    "유샛별": [
      "디지털인프라부"
    ],
    "김원오": [
      "디지털인프라부"
    ],
    "오세윤": [
      "디지털인프라부"
    ],
    "김치훈": [
      "디지털인프라부"
    ],
    "이건형": [
      "디지털인프라부"
    ],
    "이태영": [
      "NGS데이터분석부문"
    ],
    "박주현": [
      "WGS분석부"
    ],
    "김수진": [
      "WGS분석부"
    ],
    "이윤경": [
      "WGS분석부"
    ],
    "조예슬": [
      "WGS분석부"
    ],
    "국지윤": [
      "WGS분석부"
    ],
    "박진실": [
      "Exome분석부"
    ],
    "강다윤": [
      "Exome분석부"
    ],
    "전소연": [
      "Exome분석부"
    ],
    "김영재": [
      "Exome분석부"
    ],
    "문성혁": [
      "Denovo분석부"
    ],
    "이재언": [
      "Denovo분석부"
    ],
    "이선진": [
      "Denovo분석부"
    ],
    "김혜연": [
      "Statistics/Epi분석부"
    ],
    "이석우": [
      "Statistics/Epi분석부"
    ],
    "배해창": [
      "Statistics/Epi분석부"
    ],
    "백정훈": [
      "젠톡데이터분석부"
    ],
    "안성재": [
      "더바이옴분석팀"
    ],
    "김예지": [
      "개인지놈분석팀"
    ],
    "남동연": [
      "개인지놈분석팀"
    ],
    "이승준": [
      "개인지놈분석팀"
    ],
    "권순규": [
      "개인지놈분석팀"
    ],
    "이동욱": [
      "Trans분석부"
    ],
    "박혜린": [
      "Trans분석부"
    ],
    "심태용": [
      "Trans분석부"
    ],
    "이수진": [
      "Trans분석부"
    ],
    "박신현": [
      "Trans분석부"
    ],
    "권낙중": [
      "정밀의학연구소",
      "인체유래물은행"
    ],
    "김홍근": [
      "정밀의학연구팀"
    ],
    "박찬혁": [
      "정밀의학연구팀"
    ],
    "김남욱": [
      "정밀의학연구팀"
    ],
    "신상윤": [
      "기술전략실"
    ],
    "문예진": [
      "기술전략실"
    ],
    "박영환": [
      "기술전략실"
    ],
    "유승근": [
      "기술전략실"
    ],
    "김유빈": [
      "기술전략실"
    ],
    "오승현": [
      "글로벌데이터분석TFT"
    ],
    "조은정": [
      "글로벌데이터분석TFT"
    ],
    "이효진": [
      "글로벌데이터분석TFT"
    ],
    "노미라": [
      "글로벌데이터분석TFT"
    ],
    "박상민": [
      "정보보안부"
    ],
    "은우종": [
      "경영지원총괄",
      "Risk&Compliance"
    ],
    "김종혁": [
      "AI전략실"
    ],
    "윤소율": [
      "AI전략실",
      "AI TFT"
    ],
    "박진우": [
      "Risk&Compliance"
    ],
    "김소현": [
      "Risk&Compliance"
    ],
    "임지연": [
      "Risk&Compliance"
    ],
    "박용재": [
      "Business Partner"
    ],
    "이중섭": [
      "경영기획부"
    ],
    "정재훈": [
      "경영기획팀"
    ],
    "윤재용": [
      "경영기획팀"
    ],
    "신재은": [
      "커뮤니케이션팀"
    ],
    "심성섭": [
      "Finance&Accounting"
    ],
    "saptest3": [
      "Finance&Accounting"
    ],
    "전흥배": [
      "재무관리부"
    ],
    "오명렬": [
      "재무팀"
    ],
    "재무[합의]": [
      "재무팀"
    ],
    "자금[합의계정]": [
      "재무팀"
    ],
    "김효경": [
      "재무팀"
    ],
    "김나현": [
      "재무팀"
    ],
    "윤세희": [
      "재무팀"
    ],
    "관리회계[합의]": [
      "관리회계팀"
    ],
    "조문지": [
      "관리회계팀"
    ],
    "류태호": [
      "관리회계팀"
    ],
    "송태영": [
      "내부회계관리부"
    ],
    "시효영": [
      "SAP운영팀"
    ],
    "SAP운영팀[합의계정]": [
      "SAP운영팀"
    ],
    "전아름두리": [
      "구매부"
    ],
    "구매[합의계정]": [
      "구매부"
    ],
    "오영은": [
      "구매부"
    ],
    "이준영": [
      "구매부"
    ],
    "최서연": [
      "구매부"
    ],
    "홍석주": [
      "People&Communication"
    ],
    "김병혁": [
      "인사부"
    ],
    "최태철": [
      "인사부"
    ],
    "최명선": [
      "인사부"
    ],
    "김창수": [
      "인사부"
    ],
    "신문영": [
      "인사부"
    ],
    "한성민": [
      "인사부"
    ],
    "박경은": [
      "인사부"
    ],
    "김은혜": [
      "인사부"
    ],
    "목정훈": [
      "Operation&Maintenance",
      "총무부",
      "시설관리팀"
    ],
    "총무[합의계정]": [
      "Operation&Maintenance"
    ],
    "채영민": [
      "총무팀"
    ],
    "박찬영": [
      "총무팀"
    ],
    "이원봉소장": [
      "시설관리팀"
    ],
    "서원재": [
      "Design"
    ],
    "김선희": [
      "Design"
    ],
    "임성주": [
      "Design"
    ],
    "강동희": [
      "Design"
    ],
    "이지연": [
      "Design"
    ],
    "최정윤": [
      "RA/QA부"
    ],
    "권다솜": [
      "RA/QA부"
    ],
    "김정화": [
      "RA/QA부"
    ],
    "차지원": [
      "RA/QA부"
    ],
    "정재성": [
      "안전보건관리실"
    ],
    "다우테스트": [
      "기타"
    ],
    "saptest1": [
      "기타"
    ],
    "saptest2": [
      "기타"
    ],
    "ngseqlab": [
      "기타"
    ],
    "일루미나": [
      "기타"
    ],
    "포털지기": [
      "기타"
    ]
  },
  "emailToDepts": {}
}
/* BUNDLED_ORG_MAP:END */;

  const STYLE = `
  .tm-org-highlight { background: #fff1a8 !important; box-shadow: inset 0 0 0 1px #f1c40f; font-weight: 700; }
  .tm-org-ui { position: fixed; z-index: 99999; right: 100px; top: 3px; background: transparent; border: none; padding: 0; border-radius: 8px; box-shadow: none; font: 13px/1.4 Arial, sans-serif; }
  .tm-org-ui.open { background: #fff; border: 1px solid #ddd; padding: 8px 10px; box-shadow: 0 6px 16px rgba(0,0,0,0.12); }
  .tm-org-ui .tm-toggle { margin: 0; font-size: 14px; padding: 6px 12px; background: #0b2a5b; color: #fff; border: 1px solid #0b2a5b; border-radius: 4px; cursor: pointer; }
  .tm-org-panel { display: none; margin-top: 8px; width: 280px; text-align: center; }
  .tm-org-panel.show { display: block; }
  .tm-org-panel .tm-panel-btn { margin: 6px 6px 0 6px; font-size: 12px; padding: 4px 10px; background: #0b2a5b; color: #fff; border: 1px solid #0b2a5b; border-radius: 0; cursor: pointer; }
  .tm-org-ui .status { margin-top: 8px; color: #555; max-width: 280px; word-break: break-word; text-align: left; }
  `;

  GM_addStyle(STYLE);

  let ui = null;
  let statusEl = null;
  let panelEl = null;
  const setStatus = (msg) => {
    if (statusEl) statusEl.textContent = msg;
  };

  if (isLogPopupPage()) {
    ui = document.createElement("div");
    ui.className = "tm-org-ui";
    ui.innerHTML = `
      <button id="tm-toggle" class="tm-toggle">PM highlight ▼</button>
      <div class="tm-org-panel" id="tm-panel">
        <div><strong>Org Highlight</strong></div>
        <button id="tm-load-org" class="tm-panel-btn">Import</button>
        <button id="tm-debug" class="tm-panel-btn">Debug</button>
        <div class="status" id="tm-status">Not loaded</div>
      </div>
    `;
    document.documentElement.appendChild(ui);
    statusEl = ui.querySelector("#tm-status");
    panelEl = ui.querySelector("#tm-panel");
  }

  async function pickOrgSourceFile() {
    if (window.showOpenFilePicker) {
      try {
        setStatus("Select org source (.json or org.db)");
        const [handle] = await window.showOpenFilePicker({
          id: "macrogen-org-source",
          multiple: false,
          types: [
            {
              description: "Org mapping json",
              accept: { "application/json": [".json"] },
            },
            {
              description: "macrogen org db",
              accept: { "application/octet-stream": [".db", ".sqlite", ".sqlite3", ".1"] },
            },
          ],
        });
        return handle.getFile();
      } catch (err) {
        setStatus("File picker blocked; falling back to file input.");
      }
    }

    return new Promise((resolve, reject) => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".json,.db,.sqlite,.sqlite3,.1,*/*";
      input.onchange = () => {
        if (!input.files || !input.files[0]) {
          reject(new Error("No file selected"));
          return;
        }
        resolve(input.files[0]);
      };
      input.click();
    });
  }

  function isVisible(el) {
    if (!el) return false;
    const rects = el.getClientRects();
    if (!rects || !rects.length) return false;
    const style = window.getComputedStyle(el);
    return style.visibility !== "hidden" && style.display !== "none";
  }

  function isDetailPage() {
    if (document.querySelector("#posaUserId") || document.querySelector("#prsaUserId")) return true;
    if (document.querySelector("input[name='posaUserId']") || document.querySelector("input[name='prsaUserId']")) return true;
    const ths = Array.from(document.querySelectorAll("th"));
    return ths.some((th) => {
      const t = textOf(th);
      return t === "Pre-Sales" || t === "Post-Sales" || t === "Pre Sales" || t === "Post Sales";
    });
  }

  function isLogPopupPage() {
    const path = location.pathname || "";
    return path.endsWith(LOG_POPUP_PATH);
  }

  function getPopupContainer() {
    if (!isLogPopupPage() && window.opener) return null;
    if (!isLogPopupPage() && window !== window.top) return null;
    if (!isLogPopupPage()) return null;
    if (window.opener || window !== window.top) return document.body;
    const selectors = [
      "[role='dialog']",
      ".ui-dialog",
      ".modal",
      ".layer",
      ".layer-popup",
      ".popup",
      ".pop",
      ".ui-layer",
      ".k-window",
    ];
    const candidates = Array.from(document.querySelectorAll(selectors.join(","))).filter(isVisible);
    if (candidates.length) return candidates[candidates.length - 1];
    return null;
  }

  async function loadSqlJs() {
    const init =
      (typeof initSqlJs !== "undefined" && initSqlJs) ||
      (typeof globalThis !== "undefined" && globalThis.initSqlJs) ||
      (typeof unsafeWindow !== "undefined" && unsafeWindow.initSqlJs) ||
      (typeof window !== "undefined" && window.initSqlJs);

    if (!init) {
      throw new Error("sql.js not loaded");
    }

    try {
      return await init({
        locateFile: (file) =>
          `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.2/${file}`,
      });
    } catch (err) {
      // asm build doesn't need wasm files
      return await init();
    }
  }

  function execSingle(db, sql, params) {
    const res = db.exec(sql, params);
    if (!res || !res[0] || !res[0].values || !res[0].values[0]) return null;
    return res[0].values[0][0];
  }

  function normalizeName(value) {
    if (!value) return "";
    return String(value)
      .normalize("NFC")
      .replace(/\p{Cf}/gu, "")
      .replace(/\b(Intern|CEO|Vice President|President)\b$/i, "")
      .replace(/(인턴|사원|주임|대리|과장|차장|부장|팀장|실장|센터장|본부장|부서장|이사|상무|전무|부사장|사장|대표|회장)$/u, "")
      .replace(/\s+/g, "")
      .replace(/\(.*?\)/g, "")
      .trim();
  }

  function normalizeDeptText(value) {
    if (!value) return "";
    return String(value)
      .replace(/\(.*?\)/g, "")
      .replace(/\s+/g, "")
      .trim()
      .toLowerCase();
  }

  function getDeptAliases(dept) {
    const normalized = normalizeDeptText(dept);
    const aliases = [];
    if (!normalized) return aliases;
    if (normalized.includes("metapm")) {
      aliases.push("Meta 영업");
    }
    if (normalized.includes("국내pm") || normalized === "pm1team" || normalized === "pm2team" || normalized === "pm1팀" || normalized === "pm2팀") {
      aliases.push("PM관리부");
    }
    if (normalized.includes("해외pm")) {
      aliases.push("해외PM팀");
    }
    if (
      normalized.includes("글로벌지원팀") ||
      normalized.includes("글로벌영업지원") ||
      normalized.includes("해외법인/지사지원팀") ||
      normalized.includes("해외법인지사지원팀")
    ) {
      aliases.push("해외PM팀");
    }
    return aliases;
  }

  function uniqueList(values) {
    const seen = new Set();
    const out = [];
    for (const v of values) {
      const s = String(v || "").trim();
      if (!s) continue;
      if (!seen.has(s)) {
        seen.add(s);
        out.push(s);
      }
    }
    return out;
  }

  function addDeptWithAliases(list, dept) {
    if (!dept) return;
    const value = String(dept).trim();
    if (value) list.push(value);
    const aliases = getDeptAliases(dept);
    for (const alias of aliases) {
      if (alias) list.push(alias);
    }
  }

  function expandDeptsWithAliases(depts) {
    const list = Array.isArray(depts) ? depts : (depts ? [depts] : []);
    if (!list.length) return [];
    const out = [];
    for (const d of list) addDeptWithAliases(out, d);
    return uniqueList(out);
  }

  function directDeptsFromIds(orgMap, ids) {
    if (!orgMap || !orgMap.loginIdToDepts || !ids || !ids.length) return [];
    const out = [];
    for (const id of ids) {
      const key = toLoginId(id);
      const depts = orgMap.loginIdToDepts[key] || [];
      if (Array.isArray(depts)) out.push(...depts);
      else if (depts) out.push(depts);
    }
    return out;
  }

  function directDeptsFromNames(orgMap, names) {
    if (!orgMap || !orgMap.nameToDepts || !names || !names.length) return [];
    const out = [];
    const keys = Object.keys(orgMap.nameToDepts);
    for (const name of names) {
      const target = normalizeName(name);
      const direct = orgMap.nameToDepts[target] || orgMap.nameToDepts[name] || [];
      if (Array.isArray(direct)) out.push(...direct);
      else if (direct) out.push(direct);
      if (direct && direct.length) continue;

      for (const key of keys) {
        if (!key) continue;
        const normalizedKey = normalizeName(key);
        if (
          normalizedKey === target ||
          normalizedKey.includes(target) ||
          target.includes(normalizedKey)
        ) {
          const fuzzy = orgMap.nameToDepts[key] || [];
          if (Array.isArray(fuzzy)) out.push(...fuzzy);
          else if (fuzzy) out.push(fuzzy);
        }
      }
    }
    return uniqueList(out);
  }

  function extraDeptsFromNames(names) {
    if (!names || !names.length) return [];
    const specialNames = new Set(["한정선", "민지선", "홍정은"]);
    const out = [];
    for (const name of names) {
      const normalized = normalizeName(name);
      if (!specialNames.has(normalized)) continue;
      out.push("국내PM");
      out.push("PM관리부");
      out.push("META영업팀");
      out.push("Microbiome영업부>META영업팀");
    }
    return uniqueList(out);
  }

  function lastSegment(value) {
    if (!value) return "";
    const str = String(value);
    if (str.includes(">")) {
      return str.split(">").pop() || "";
    }
    return str;
  }

  function toLoginId(value) {
    if (!value) return "";
    return String(value).trim().toLowerCase();
  }

  function buildOrgMaps(departmentsJson, usersJson, structuredJson) {
    const deptList = JSON.parse(departmentsJson);
    const users = JSON.parse(usersJson);
    const nodes = JSON.parse(structuredJson);

    const deptNameById = {};
    for (const d of deptList) {
      if (d && typeof d === "object" && d.id != null) {
        deptNameById[d.id] = d.name || "";
      }
    }

    const userById = {};
    for (const u of users) {
      if (u && typeof u === "object" && u.userId != null) {
        userById[u.userId] = u;
      }
    }

    const loginIdToDepts = {};
    const nameToDepts = {};
    const emailToDepts = {};

    for (const node of nodes) {
      const deptId = node.id;
      const deptName = (deptNameById[deptId] || "").trim();
      const members = node.deptMembers || [];
      if (!members.length || !deptName) continue;
      for (const m of members) {
        const user = userById[m.userId];
        if (!user) continue;
        const rawLogin = user.loginId || user.login || (user.email ? user.email.split("@")[0] : "");
        const loginId = toLoginId(rawLogin);
        if (!loginId && !user.email) continue;
        if (!loginIdToDepts[loginId]) loginIdToDepts[loginId] = [];
        if (!loginIdToDepts[loginId].includes(deptName)) {
          loginIdToDepts[loginId].push(deptName);
        }
        if (user.email) {
          const emailKey = toLoginId(user.email);
          if (emailKey) {
            if (!emailToDepts[emailKey]) emailToDepts[emailKey] = [];
            if (!emailToDepts[emailKey].includes(deptName)) {
              emailToDepts[emailKey].push(deptName);
            }
          }
        }
        const nameKey = normalizeName(user.name || user.koName || user.enName || "");
        if (nameKey) {
          if (!nameToDepts[nameKey]) nameToDepts[nameKey] = [];
          if (!nameToDepts[nameKey].includes(deptName)) {
            nameToDepts[nameKey].push(deptName);
          }
        }
      }
    }

    return { loginIdToDepts, nameToDepts, emailToDepts };
  }

  function normalizeOrgMap(orgMap) {
    const normalized = {
      loginIdToDepts: {},
      nameToDepts: {},
      emailToDepts: {},
    };

    const mapKeys = ["loginIdToDepts", "nameToDepts", "emailToDepts"];
    for (const mapKey of mapKeys) {
      const source = (orgMap && orgMap[mapKey]) ? orgMap[mapKey] : {};
      for (const [rawKey, rawValues] of Object.entries(source)) {
        const key = mapKey === "nameToDepts" ? normalizeName(rawKey) : toLoginId(rawKey);
        if (!key) continue;
        const list = Array.isArray(rawValues) ? rawValues : [rawValues];
        const values = [...new Set(list.map((value) => String(value || "").trim()).filter(Boolean))];
        if (values.length) {
          normalized[mapKey][key] = values;
        }
      }
    }

    return normalized;
  }

  function storeOrgMap(orgMap, sourceLabel) {
    const normalized = normalizeOrgMap(orgMap);
    const timestamp = new Date().toISOString();
    GM_setValue(ORG_MAP_KEY, JSON.stringify(normalized));
    GM_setValue(ORG_MAP_TIME_KEY, timestamp);
    GM_setValue(ORG_MAP_VERSION_KEY, ORG_MAP_VERSION);
    GM_setValue(ORG_MAP_SOURCE_KEY, sourceLabel || `manual:${timestamp}`);
    return normalized;
  }

  function buildOrgMapFromLegacyDepartments(rows) {
    const loginIdToDepts = {};
    const nameToDepts = {};
    const emailToDepts = {};

    for (const dept of rows) {
      const deptName = String(dept && dept.deptName || "").trim();
      if (!deptName) continue;
      const members = Array.isArray(dept && dept.members) ? dept.members : [];
      for (const member of members) {
        const email = toLoginId(member && member.email || "");
        const loginId = toLoginId(member && (member.loginId || member.login) || (email ? email.split("@")[0] : ""));
        const name = normalizeName(member && (member.name || member.koName || member.enName) || "");
        if (loginId) {
          if (!loginIdToDepts[loginId]) loginIdToDepts[loginId] = [];
          if (!loginIdToDepts[loginId].includes(deptName)) loginIdToDepts[loginId].push(deptName);
        }
        if (email) {
          if (!emailToDepts[email]) emailToDepts[email] = [];
          if (!emailToDepts[email].includes(deptName)) emailToDepts[email].push(deptName);
        }
        if (name) {
          if (!nameToDepts[name]) nameToDepts[name] = [];
          if (!nameToDepts[name].includes(deptName)) nameToDepts[name].push(deptName);
        }
      }
    }

    return { loginIdToDepts, nameToDepts, emailToDepts };
  }

  function buildOrgMapFromGwPayload(payload) {
    const nameToDepts = {};
    const members = Array.isArray(payload && payload.members) ? payload.members : [];
    for (const member of members) {
      const deptName = String(member && (member.deptName || lastSegment(member.deptPath)) || "").trim();
      const name = normalizeName(member && (member.name || member.title) || "");
      if (!deptName || !name) continue;
      if (!nameToDepts[name]) nameToDepts[name] = [];
      if (!nameToDepts[name].includes(deptName)) nameToDepts[name].push(deptName);
    }
    return { loginIdToDepts: {}, nameToDepts, emailToDepts: {} };
  }

  function buildOrgMapFromJsonData(data) {
    if (data && typeof data === "object" && data.loginIdToDepts && data.nameToDepts) {
      return normalizeOrgMap(data);
    }
    if (Array.isArray(data)) {
      return normalizeOrgMap(buildOrgMapFromLegacyDepartments(data));
    }
    if (data && typeof data === "object" && Array.isArray(data.members)) {
      return normalizeOrgMap(buildOrgMapFromGwPayload(data));
    }
    throw new Error("Unsupported JSON format.");
  }

  async function loadOrgMapFromJsonFile(file) {
    setStatus(`Loading org mapping JSON: ${file.name}`);
    const text = await file.text();
    const data = JSON.parse(text);
    const orgMap = buildOrgMapFromJsonData(data);
    storeOrgMap(orgMap, `json:${file.name}`);
    setStatus(`Loaded org mapping JSON: ${Object.keys(orgMap.nameToDepts).length} names`);
    return orgMap;
  }

  function ensureBundledOrgMap() {
    const raw = GM_getValue(ORG_MAP_KEY, "");
    const version = GM_getValue(ORG_MAP_VERSION_KEY, 0);
    const source = GM_getValue(ORG_MAP_SOURCE_KEY, "");
    const shouldSeed =
      !raw ||
      version !== ORG_MAP_VERSION ||
      !source ||
      (source.startsWith("bundled:") && source !== BUNDLED_ORG_MAP_SOURCE);

    if (!shouldSeed) return null;
    return storeOrgMap(BUNDLED_ORG_MAP, BUNDLED_ORG_MAP_SOURCE);
  }

  async function loadOrgMapFromDb() {
    setStatus("Loading org source...");
    const file = await pickOrgSourceFile();
    const name = String(file && file.name || "").toLowerCase();
    if (name.endsWith(".json")) {
      return loadOrgMapFromJsonFile(file);
    }
    const buf = await file.arrayBuffer();

    const SQL = await loadSqlJs();
    const db = new SQL.Database(new Uint8Array(buf));

    const departmentsJson = execSingle(db, "SELECT name FROM Org WHERE id='departments_10'");
    const usersJson = execSingle(db, "SELECT name FROM Org WHERE id='users_10'");
    const structuredJson = execSingle(db, "SELECT name FROM Org WHERE id='structuredNodes_10'");

    if (!departmentsJson || !usersJson || !structuredJson) {
      throw new Error("Org data not found in DB.");
    }

    const orgMap = buildOrgMaps(departmentsJson, usersJson, structuredJson);
    const stored = storeOrgMap(orgMap, `db:${file.name || "org.db"}`);
    setStatus(`Loaded org DB: ${Object.keys(stored.loginIdToDepts).length} ids / ${Object.keys(stored.nameToDepts).length} names`);
    return stored;
  }

  function loadOrgMapFromStorage() {
    const seeded = ensureBundledOrgMap();
    if (seeded) return seeded;
    const version = GM_getValue(ORG_MAP_VERSION_KEY, 0);
    const raw = GM_getValue(ORG_MAP_KEY, "");
    if (version !== ORG_MAP_VERSION || !raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object" && !parsed.loginIdToDepts) {
        return normalizeOrgMap({ loginIdToDepts: parsed, nameToDepts: {}, emailToDepts: {} });
      }
      return normalizeOrgMap(parsed);
    } catch (_) {
      return storeOrgMap(BUNDLED_ORG_MAP, BUNDLED_ORG_MAP_SOURCE);
    }
  }

  function getSalesLoginIdsFromDocument(doc) {
    const root = doc || document;
    const posa = root.querySelector("#posaUserId")?.value || root.querySelector("input[name='posaUserId']")?.value || "";
    const prsa = root.querySelector("#prsaUserId")?.value || root.querySelector("input[name='prsaUserId']")?.value || "";
    const chosen = posa || prsa;
    return [toLoginId(chosen)].filter(Boolean);
  }

  function textOf(el) {
    if (!el) return "";
    return (el.textContent || "").trim();
  }

  function getSalesNamesFromDocument(doc) {
    const root = doc || document;
    const names = [];
    const posa = textOf(root.querySelector("#posaUserNm"));
    const prsa = textOf(root.querySelector("#prsaUserNm"));
    if (posa) names.push(posa);
    else if (prsa) names.push(prsa);

    if (!names.length) {
      const labelPriority = ["Post-Sales", "Post Sales", "Pre-Sales", "Pre Sales"];
      const ths = Array.from(root.querySelectorAll("th"));
      for (const label of labelPriority) {
        const th = ths.find((el) => textOf(el) === label);
        if (th) {
          const td = th.nextElementSibling;
          const tdText = textOf(td);
          if (tdText) names.push(tdText);
          break;
        }
      }
    }

    return names.map(normalizeName).filter(Boolean);
  }

  function getSalesSourceFromPage() {
    const posa = document.querySelector("#posaUserId")?.value || document.querySelector("input[name='posaUserId']")?.value || "";
    const prsa = document.querySelector("#prsaUserId")?.value || document.querySelector("input[name='prsaUserId']")?.value || "";
    if (posa) return "post";
    if (prsa) return "pre";
    return "none";
  }

  function getSalesSourceWindow() {
    try {
      if (window.opener && window.opener.location && window.opener.location.origin === location.origin) {
        return window.opener;
      }
    } catch (_) {
      // ignore cross-origin
    }
    return window;
  }

  function getSessionStorage(targetWindow) {
    try {
      return targetWindow.sessionStorage;
    } catch (_) {
      return null;
    }
  }

  function getSalesStamp(targetWindow) {
    const ss = getSessionStorage(targetWindow || window);
    if (!ss) return "";
    return ss.getItem(SALES_IDS_SESSION_TIME_KEY) || ss.getItem(SALES_NAMES_SESSION_TIME_KEY) || "";
  }

  function storeSalesLoginIds(ids, targetWindow, skipGlobal) {
    if (!ids || !ids.length) return;
    const timestamp = new Date().toISOString();
    if (!skipGlobal) {
      GM_setValue(SALES_IDS_KEY, JSON.stringify(ids));
      GM_setValue(SALES_IDS_TIME_KEY, timestamp);
    }
    const ss = getSessionStorage(targetWindow || window);
    if (ss) {
      ss.setItem(SALES_IDS_SESSION_KEY, JSON.stringify(ids));
      ss.setItem(SALES_IDS_SESSION_TIME_KEY, timestamp);
    }
  }

  function storeSalesNames(names, targetWindow, skipGlobal) {
    if (!names || !names.length) return;
    const timestamp = new Date().toISOString();
    if (!skipGlobal) {
      GM_setValue(SALES_NAMES_KEY, JSON.stringify(names));
      GM_setValue(SALES_NAMES_TIME_KEY, timestamp);
    }
    const ss = getSessionStorage(targetWindow || window);
    if (ss) {
      ss.setItem(SALES_NAMES_SESSION_KEY, JSON.stringify(names));
      ss.setItem(SALES_NAMES_SESSION_TIME_KEY, timestamp);
    }
  }

  function loadSalesLoginIdsFromSession(targetWindow) {
    const ss = getSessionStorage(targetWindow || window);
    if (!ss) return [];
    const raw = ss.getItem(SALES_IDS_SESSION_KEY);
    if (!raw) return [];
    try {
      const ids = JSON.parse(raw);
      return Array.isArray(ids) ? ids.map(toLoginId).filter(Boolean) : [];
    } catch (_) {
      return [];
    }
  }

  function loadSalesLoginIdsFromGlobal() {
    const raw = GM_getValue(SALES_IDS_KEY, "");
    if (!raw) return [];
    try {
      const ids = JSON.parse(raw);
      return Array.isArray(ids) ? ids.map(toLoginId).filter(Boolean) : [];
    } catch (_) {
      return [];
    }
  }

  function loadSalesNamesFromSession(targetWindow) {
    const ss = getSessionStorage(targetWindow || window);
    if (!ss) return [];
    const raw = ss.getItem(SALES_NAMES_SESSION_KEY);
    if (!raw) return [];
    try {
      const names = JSON.parse(raw);
      return Array.isArray(names) ? names.map(normalizeName).filter(Boolean) : [];
    } catch (_) {
      return [];
    }
  }

  function loadSalesNamesFromGlobal() {
    const raw = GM_getValue(SALES_NAMES_KEY, "");
    if (!raw) return [];
    try {
      const names = JSON.parse(raw);
      return Array.isArray(names) ? names.map(normalizeName).filter(Boolean) : [];
    } catch (_) {
      return [];
    }
  }

  function getSalesLoginIds() {
    const sourceWindow = getSalesSourceWindow();
    const pageIds = getSalesLoginIdsFromDocument(sourceWindow.document);
    if (pageIds.length) {
      storeSalesLoginIds(pageIds, sourceWindow, sourceWindow !== window);
      return pageIds;
    }
    const sessionIds = loadSalesLoginIdsFromSession(sourceWindow);
    if (sessionIds.length) return sessionIds;
    return loadSalesLoginIdsFromGlobal();
  }

  function getSalesNames() {
    const sourceWindow = getSalesSourceWindow();
    const pageNames = getSalesNamesFromDocument(sourceWindow.document);
    if (pageNames.length) {
      storeSalesNames(pageNames, sourceWindow, sourceWindow !== window);
      return pageNames;
    }
    const sessionNames = loadSalesNamesFromSession(sourceWindow);
    if (sessionNames.length) return sessionNames;
    return loadSalesNamesFromGlobal();
  }

  function findDeptNames(orgMap, loginIdsOverride, namesOverride) {
    const loginIds = (loginIdsOverride && loginIdsOverride.length) ? loginIdsOverride : getSalesLoginIds();
    const deptSet = new Set();
    const rawDeptList = [];
    if (orgMap && orgMap.loginIdToDepts && loginIds.length) {
      for (const loginId of loginIds) {
        const key = toLoginId(loginId);
        let depts = orgMap.loginIdToDepts[key] || [];
        if (Array.isArray(depts)) {
          for (const d of depts) {
            rawDeptList.push(d);
            addDeptWithAliases(rawDeptList, d);
          }
        } else if (depts) {
          rawDeptList.push(depts);
          addDeptWithAliases(rawDeptList, depts);
        }
        if (!depts.length) {
          const keys = Object.keys(orgMap.loginIdToDepts);
          for (const k of keys) {
            if (!k) continue;
            if (k.includes(key) || key.includes(k)) {
              const fuzzy = orgMap.loginIdToDepts[k] || [];
              for (const d of fuzzy) {
                rawDeptList.push(d);
                addDeptWithAliases(rawDeptList, d);
              }
            }
          }
        }
      }
    }
    if (!rawDeptList.length && orgMap && orgMap.nameToDepts) {
      const names = (namesOverride && namesOverride.length) ? namesOverride : getSalesNames();
      for (const name of names) {
        const target = normalizeName(name);
        let depts = orgMap.nameToDepts[target] || orgMap.nameToDepts[name] || [];
        for (const d of depts) {
          rawDeptList.push(d);
          addDeptWithAliases(rawDeptList, d);
        }
        if (!depts.length) {
          const keys = Object.keys(orgMap.nameToDepts);
          for (const k of keys) {
            if (!k) continue;
            const normalizedKey = normalizeName(k);
            if (
              normalizedKey === target ||
              normalizedKey.includes(target) ||
              target.includes(normalizedKey)
            ) {
              const fuzzy = orgMap.nameToDepts[k] || [];
              for (const d of fuzzy) {
                rawDeptList.push(d);
                addDeptWithAliases(rawDeptList, d);
              }
            }
          }
        }
      }
    }
    if (rawDeptList.length) {
      for (const d of expandDeptsWithAliases(rawDeptList)) deptSet.add(d);
    }
    return Array.from(deptSet);
  }

  function matchesDept(text, dept) {
    if (!text || !dept) return false;
    const t = normalizeDeptText(text);
    const d = normalizeDeptText(dept);
    if (!t || !d) return false;
    if (t === d) return true;
    if (t.includes(d) || d.includes(t)) return true;
    const tLast = normalizeDeptText(lastSegment(text));
    if (tLast && (tLast === d || tLast.includes(d) || d.includes(tLast))) return true;
    return false;
  }

  function getCheckboxLabelText(cb) {
    if (!cb) return "";
    if (cb.labels && cb.labels.length) return textOf(cb.labels[0]);
    if (cb.nextSibling && cb.nextSibling.nodeType === Node.TEXT_NODE) {
      return String(cb.nextSibling.textContent || "").trim();
    }
    if (cb.nextElementSibling) return textOf(cb.nextElementSibling);
    const parent = cb.parentElement;
    if (parent) {
      const clone = parent.cloneNode(true);
      clone.querySelectorAll("input").forEach((el) => el.remove());
      return textOf(clone);
    }
    return "";
  }

  function highlightDeptNames(deptNames, root) {
    if (!deptNames.length) return 0;
    const scope = root || document;
    let count = 0;

    const checkboxes = Array.from(scope.querySelectorAll("input[type='checkbox']"));
    for (const cb of checkboxes) {
      let labelEl = cb.closest("label") || cb.parentElement || cb.nextElementSibling;
      const text = getCheckboxLabelText(cb);
      if (!text) continue;
      for (const dept of deptNames) {
        if (matchesDept(text, dept)) {
          if (labelEl) labelEl.classList.add("tm-org-highlight");
          count++;
          break;
        }
      }
    }

    const candidates = scope.querySelectorAll("td, span, div, a, li");
    candidates.forEach((el) => {
      const text = textOf(el);
      if (!text || text.length > 80) return;
      for (const dept of deptNames) {
        if (matchesDept(text, dept)) {
          el.classList.add("tm-org-highlight");
          count++;
          break;
        }
      }
    });

    return count;
  }

  function clearHighlights(root) {
    const scope = root || document;
    scope.querySelectorAll(".tm-org-highlight").forEach((el) => el.classList.remove("tm-org-highlight"));
  }

  function getDeptNamesForHighlight(orgMap, ids, names) {
    const extraNames = expandDeptsWithAliases(extraDeptsFromNames(names));
    let deptNames = findDeptNames(orgMap, ids, names);
    if (deptNames.length || extraNames.length) {
      return uniqueList([...deptNames, ...extraNames]);
    }
    if (!deptNames.length) {
      const directNames = expandDeptsWithAliases(directDeptsFromNames(orgMap, names));
      if (directNames.length || extraNames.length) {
        return uniqueList([...directNames, ...extraNames]);
      }
      const direct = directDeptsFromIds(orgMap, ids);
      const fallback = expandDeptsWithAliases(direct);
      if (fallback.length || extraNames.length) {
        return uniqueList([...fallback, ...extraNames]);
      }
      if (direct.length) return uniqueList(direct);
    }
    return deptNames;
  }

  function highlightNow() {
    const orgMap = loadOrgMapFromStorage();
    if (!orgMap) {
      setStatus("Org mapping not loaded. Click 'Import' if you want to override the bundled map.");
      return;
    }
    if (!isLogPopupPage()) {
      setStatus("Highlight works only in Log popup.");
      return;
    }
    const pageIds = getSalesLoginIdsFromDocument(document);
    if (pageIds.length) {
      storeSalesLoginIds(pageIds);
    }
    const pageNames = getSalesNamesFromDocument(document);
    if (pageNames.length) {
      storeSalesNames(pageNames);
    }
    const ids = pageIds.length ? pageIds : getSalesLoginIds();
    const names = pageNames.length ? pageNames : getSalesNames();
    const deptNames = getDeptNamesForHighlight(orgMap, ids, names);
    if (!deptNames.length) {
      const cachedAt = GM_getValue(SALES_IDS_TIME_KEY, "");
      const cachedNamesAt = GM_getValue(SALES_NAMES_TIME_KEY, "");
      const hint = cachedAt || cachedNamesAt ? ` (cached ${cachedAt || cachedNamesAt})` : "";
      setStatus(`No dept names found from current sales info${hint}.`);
      return;
    }
    const popupRoot = getPopupContainer();
    if (!popupRoot) {
      setStatus("Popup not open. Open the popup to highlight.");
      return;
    }
    clearHighlights(popupRoot);
    const count = highlightDeptNames(deptNames, popupRoot);
    setStatus(`Highlighted ${count} items for: ${deptNames.join(", ")}`);
  }

  function autoHighlightIfPopup() {
    if (!isLogPopupPage()) return;
    const orgMap = loadOrgMapFromStorage();
    if (!orgMap) return;
    const popupRoot = getPopupContainer();
    if (!popupRoot) return;
    const deptNames = getDeptNamesForHighlight(orgMap, getSalesLoginIds(), getSalesNames());
    if (!deptNames.length) return;
    clearHighlights(popupRoot);
    highlightDeptNames(deptNames, popupRoot);
  }

  function debugInfo() {
    const orgMap = loadOrgMapFromStorage();
    const orgVersion = GM_getValue(ORG_MAP_VERSION_KEY, 0);
    const orgSource = GM_getValue(ORG_MAP_SOURCE_KEY, "");
    const postIds = getSalesLoginIdsFromDocument(document);
    const postNames = getSalesNamesFromDocument(document);
    const pageSource = getSalesSourceFromPage();
    const sourceWindow = getSalesSourceWindow();
    const sourceLabel = sourceWindow === window ? "self" : "opener";
    const cachedIds = loadSalesLoginIdsFromGlobal();
    const cachedNames = loadSalesNamesFromGlobal();
    const sessionIds = loadSalesLoginIdsFromSession(sourceWindow);
    const sessionNames = loadSalesNamesFromSession(sourceWindow);
    const usedIds = getSalesLoginIds();
    const usedNames = getSalesNames();
    const deptNames = orgMap ? findDeptNames(orgMap, usedIds, usedNames) : [];
    const directDepts = directDeptsFromIds(orgMap, usedIds);
    const directNameDepts = directDeptsFromNames(orgMap, usedNames);
    const fallbackDepts = expandDeptsWithAliases(directDepts);
    const usedNameDeps = (orgMap && orgMap.nameToDepts)
      ? usedNames.map((name) => {
        const target = normalizeName(name);
        const direct = orgMap.nameToDepts[target] || orgMap.nameToDepts[name] || [];
        return `${name}:${direct.join(",") || "(none)"}`;
      }).join(" | ")
      : "(no orgMap)";
    const directMeta = `type:${typeof directDepts}; isArray:${Array.isArray(directDepts)}; len:${directDepts.length || 0}`;
    const fallbackMeta = `len:${fallbackDepts.length || 0}`;
    const idDeps = (orgMap && orgMap.loginIdToDepts) ? postIds.map((id) => `${id}:${(orgMap.loginIdToDepts[id] || []).join(",") || "(none)"}`).join(" | ") : "(no orgMap)";
    const usedIdDeps = (orgMap && orgMap.loginIdToDepts) ? usedIds.map((id) => `${id}:${(orgMap.loginIdToDepts[id] || []).join(",") || "(none)"}`).join(" | ") : "(no orgMap)";

    const info = [
      `orgMap: ${orgMap ? "yes" : "no"}`,
      `orgVer: ${orgVersion}`,
      `orgSource: ${orgSource || "(none)"}`,
      `orgLoginKeys: ${orgMap && orgMap.loginIdToDepts ? Object.keys(orgMap.loginIdToDepts).length : 0}`,
      `orgNameKeys: ${orgMap && orgMap.nameToDepts ? Object.keys(orgMap.nameToDepts).length : 0}`,
      `postIds: ${postIds.join(", ") || "(none)"}`,
      `postNames: ${postNames.join(", ") || "(none)"}`,
      `pageSource: ${pageSource}`,
      `sourceWindow: ${sourceLabel}`,
      `sessionIds: ${sessionIds.join(", ") || "(none)"}`,
      `sessionNames: ${sessionNames.join(", ") || "(none)"}`,
      `cachedIds: ${cachedIds.join(", ") || "(none)"}`,
      `cachedNames: ${cachedNames.join(", ") || "(none)"}`,
      `usedIds: ${usedIds.join(", ") || "(none)"}`,
      `usedNames: ${usedNames.join(", ") || "(none)"}`,
      `usedIdDepts: ${usedIdDeps}`,
      `usedNameDepts: ${usedNameDeps}`,
      `directNameDepts: ${directNameDepts.join(", ") || "(none)"}`,
      `directDepts: ${directDepts.join(", ") || "(none)"}`,
      `fallbackDepts: ${fallbackDepts.join(", ") || "(none)"}`,
      `directMeta: ${directMeta}`,
      `fallbackMeta: ${fallbackMeta}`,
      `idDepts: ${idDeps}`,
      `matchedDepts: ${deptNames.join(", ") || "(none)"}`,
      `matchedDeptsJson: ${JSON.stringify(deptNames)}`,
      `scriptVer: ${SCRIPT_VERSION}`,
    ].join(" | ");

    setStatus(info);
  }

  if (ui) {
    const toggleBtn = ui.querySelector("#tm-toggle");
    const updateToggleLabel = () => {
      const isOpen = panelEl.classList.contains("show");
      toggleBtn.textContent = `PM highlight ${isOpen ? "▲" : "▼"}`;
      ui.classList.toggle("open", isOpen);
    };
    updateToggleLabel();

    toggleBtn.addEventListener("click", () => {
      panelEl.classList.toggle("show");
      updateToggleLabel();
    });

    ui.querySelector("#tm-load-org").addEventListener("click", async () => {
      try {
        await loadOrgMapFromDb();
        if (isLogPopupPage()) {
          const popupRoot = getPopupContainer();
          if (popupRoot) {
            highlightNow();
          } else {
            setStatus("Org mapping loaded. Open the popup to highlight.");
          }
        } else {
          setStatus("Org mapping loaded.");
        }
      } catch (err) {
        setStatus(`Load failed: ${err.message}`);
      }
    });

    ui.querySelector("#tm-debug").addEventListener("click", () => {
      debugInfo();
    });
  }

  const observer = new MutationObserver(() => {
    const orgMap = loadOrgMapFromStorage();
    if (!orgMap) return;
    const popupRoot = getPopupContainer();
    if (!popupRoot) return;
    const deptNames = getDeptNamesForHighlight(orgMap, getSalesLoginIds(), getSalesNames());
    if (!deptNames.length) return;
    clearHighlights(popupRoot);
    highlightDeptNames(deptNames, popupRoot);
  });

  observer.observe(document.documentElement, { childList: true, subtree: true });

  const updatedAt = GM_getValue(ORG_MAP_TIME_KEY, "");
  const updatedSource = GM_getValue(ORG_MAP_SOURCE_KEY, "");
  if (updatedAt) {
    setStatus(`Org mapping loaded (${updatedAt}${updatedSource ? `, ${updatedSource}` : ""}).`);
  }
  if (isLogPopupPage()) {
    setTimeout(autoHighlightIfPopup, 500);
  }

  // Capture Post/Pre sales IDs on detail pages even before clicking highlight.
  const captureIds = () => {
    const ids = getSalesLoginIdsFromDocument(document);
    if (ids.length) {
      storeSalesLoginIds(ids);
    }
    const names = getSalesNamesFromDocument(document);
    if (names.length) {
      storeSalesNames(names);
    }
  };
  captureIds();
  setInterval(captureIds, 2000);

  let lastSalesStamp = getSalesStamp(getSalesSourceWindow());
  setInterval(() => {
    const stamp = getSalesStamp(getSalesSourceWindow());
    if (stamp && stamp !== lastSalesStamp) {
      lastSalesStamp = stamp;
      autoHighlightIfPopup();
    }
  }, 2000);
})();
