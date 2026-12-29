const LANG_KEY = "tt_lang";

const DICT = {
  en: {
    pageTitle: "TinyTools Studio — 100% Offline Privacy Utilities (Zero Uploads)",
    navCta: "Follow @orangemsk on X →",
    heroPill: "$0 FREE CORE · $9 ONCE FOR ALL PRO TOOLS (VS $240/YR SAAS)",
    heroTitle: "Offline privacy tools for real-world files.",
    heroSub: "Never upload IDs, contracts, tax invoices, or secret screenshots to sketchy cloud sites again. Everything executes locally in your browser.",
    flagshipLabel: "FLAGSHIP PRIVACY UTILITIES",
    helpersLabel: "CREATOR HELPERS",
    tagFlagship: "FLAGSHIP · OFFLINE",
    tagTax: "FREELANCE · TAX SEASON",
    tagHelper: "UTILITY",
    tagSeasonal: "SEASONAL",
    smDesc: "Permanently pixelate or blackout sensitive regions, export flattened PDFs, apply anti-misuse ID watermarks, and inspect/strip hidden EXIF & GPS metadata — 0 KB uploaded, works in Airplane Mode.",
    smMeta: "EXIF/GPS Audit · Flattened PDF · Live Pro Preview · EN/中文/日本語/ES",
    invDesc: "Free no-signup Fiverr Workspace alternative. Multi-currency PDF invoices in 30 seconds with local history, Paid/Unpaid tracking, Tax Season CSV export, and 4 languages.",
    invMeta: "4 Languages EN/中文/日本語/ES · Local History · Tax CSV · PDF Print",
    tsDesc: "Exact X 280 weighted char splitter for EN + CJK + URLs with copy checklists.",
    snapDesc: "Turn notes & threads into clean 2x visual cards for X and LinkedIn.",
    hcDesc: "Multi-language Christmas, 2026 Recap & New Year 2027 cards.",
    openFree: "Open Free Tool",
    proBtn: "Pro $9 (All Tools)",
    p1Title: "Verify It Yourself (Turn Off Wi-Fi)",
    p1Desc: "Pure client-side HTML/CSS/JS with zero tracking or backend servers. Open DevTools → Network or disconnect Wi-Fi to confirm 0 bytes leave your machine.",
    p2Title: "One $9 Key Unlocks ALL Tools",
    p2Desc: "Stop paying $240/yr for cloud SaaS walls. Core tools stay free forever; one optional $9 Gumroad key unlocks SafeMask Pro + QuickInvoice Pro together.",
    p3Title: "Instant Load, Zero Login",
    p3Desc: "No accounts, no email walls, no daily upload caps. Open the page and solve the problem in seconds.",
    footerText: 'TinyTools Studio · Built in public by <a href="https://x.com/orangemsk" target="_blank" rel="noopener">@orangemsk on X</a>',
  },
  zh: {
    pageTitle: "TinyTools Studio — 断网可用的本地隐私实用工具箱",
    navCta: "关注 X @orangemsk →",
    heroPill: "告别 $240/年订阅墙 · 核心永久免费 · $9 一码买断全站 Pro",
    heroTitle: "只做真正解决隐私痛点的断网小工具。",
    heroSub: "身份证、护照、合同、财务发票和含密钥的截图，再也不用冒险传到陌生网站。所有操作 100% 在你自己的浏览器本地完成。",
    flagshipLabel: "主力离线隐私工具",
    helpersLabel: "创作者辅助工具",
    tagFlagship: "主力 · 断网可用",
    tagTax: "自由职业 · 报税季",
    tagHelper: "小工具",
    tagSeasonal: "节日限定",
    smDesc: "不可逆像素打码/实心涂黑 + 栅格化安全 PDF 导出 + 证件防盗用水印 + 二进制检测并抹除照片 EXIF/GPS 定位——支持实时预览 Pro 效果，断网也能用。",
    smMeta: "EXIF/GPS 体检 · 安全 PDF · 实时预览 · 中/英/日/西",
    invDesc: "免登录 Fiverr Workspace 免费平替：30 秒生成 4 语种多币种 PDF 发票，含本地历史库、收款状态、编号递增与报税季 CSV 导出，财务数据绝不离开设备。",
    invMeta: "中/英/日/西 4 语种 · 本地历史库 · 报税 CSV · PDF 打印",
    tsDesc: "精准按 X 官方规则计算中英混排 280 加权字符，自动分段防漏发。",
    snapDesc: "把笔记与长推转成清爽的 2x 社交配图。",
    hcDesc: "多语言圣诞、2026 年度复盘与 2027 新年/年賀状贺卡。",
    openFree: "免费打开使用",
    proBtn: "$9 解锁全站",
    p1Title: "敢让你关 Wi-Fi 自测",
    p1Desc: "纯前端零追踪零后台。打开浏览器开发者工具 Network 面板或直接断网，就能验证没有任何字节离开你的电脑。",
    p2Title: "一码买断全站 Pro（$9 终身）",
    p2Desc: "核心隐私和实用功能永久免费；只需一次 $9 买断，同一个激活码同时解锁 SafeMask Pro 与 QuickInvoice Pro 全部进阶功能。",
    p3Title: "秒开即用，无需登录",
    p3Desc: "没有注册弹窗、没有每日次数限制，打开就能解决手头麻烦。",
    footerText: 'TinyTools Studio · 由 <a href="https://x.com/orangemsk" target="_blank" rel="noopener">X @orangemsk</a> 公开打造',
  },
  ja: {
    pageTitle: "TinyTools Studio — 送信ゼロ・オフライン動作のプライバシーWebツール",
    navCta: "X @orangemsk をフォロー →",
    heroPill: "基本無料 · $9買い切りで全Proツール共通解除（年間$240不要）",
    heroTitle: "大切な書類を守る、完全ローカル実用ツール。",
    heroSub: "身分証・契約書・請求書・APIキー画面を外部サーバーへ送信する必要はありません。すべてブラウザ内で完結します。",
    flagshipLabel: "主力オフラインツール",
    helpersLabel: "クリエイター補助",
    tagFlagship: "主力 · オフライン",
    tagTax: "請求書 · 確定申告",
    tagHelper: "ツール",
    tagSeasonal: "季節限定",
    smDesc: "不可逆モザイク/黒塗り・安全PDF出力・本人確認透かし・EXIF/GPS診断と完全削除。Pro機能のライブプレビュー対応。",
    smMeta: "EXIF/GPS診断 · 安全PDF · ライブプレビュー · 日/英/中/西",
    invDesc: "登録不要・4言語対応PDF請求書を30秒で作成。ローカル履歴管理・未入金/入金済切替・確定申告CSV出力対応。",
    invMeta: "4言語対応 · ローカル履歴 · 確定申告CSV · PDF印刷",
    tsDesc: "日英中混在のXスレッドを280加重文字数ルールで正確に分割。",
    snapDesc: "メモやスレッドを高解像度カードに変換。",
    hcDesc: "多言語クリスマス・2026振り返り・2027年賀状。",
    openFree: "無料で使う",
    proBtn: "Pro $9 (共通)",
    p1Title: "Wi-Fiを切って検証可能",
    p1Desc: "純粋なHTML/CSS/JSのみ。外部送信もトラッキングもゼロで安心です。",
    p2Title: "1つの$9キーで全ツール解除",
    p2Desc: "基本機能は永久無料。一度きりの$9キーで SafeMask Pro と QuickInvoice Pro の両方を解除。",
    p3Title: "即起動・ログイン不要",
    p3Desc: "登録やメール認証なしで数秒で作業完了。",
    footerText: 'TinyTools Studio · Built in public by <a href="https://x.com/orangemsk" target="_blank" rel="noopener">@orangemsk on X</a>',
  },
  es: {
    pageTitle: "TinyTools Studio — Herramientas privadas 100% offline",
    navCta: "Sigue a @orangemsk en X →",
    heroPill: "GRATIS SIEMPRE · $9 ÚNICO PARA TODOS LOS PRO (VS $240/AÑO)",
    heroTitle: "Herramientas offline para archivos reales.",
    heroSub: "No subas documentos de identidad, contratos ni facturas a sitios desconocidos. Todo ocurre localmente en tu navegador.",
    flagshipLabel: "UTILIDADES PRINCIPALES DE PRIVACIDAD",
    helpersLabel: "AYUDANTES PARA CREADORES",
    tagFlagship: "PRINCIPAL · OFFLINE",
    tagTax: "FREELANCE · FACTURAS",
    tagHelper: "UTILIDAD",
    tagSeasonal: "TEMPORADA",
    smDesc: "Pixela o tacha datos irreversiblemente, exporta PDFs planos, añade marcas de agua y borra EXIF/GPS ocultos — 0 KB subidos.",
    smMeta: "EXIF/GPS · PDF plano · Vista previa Pro · EN/中文/日本語/ES",
    invDesc: "Alternativa gratis sin registro a Fiverr Workspace. Facturas PDF multimoneda con historial local, CSV fiscal y 4 idiomas.",
    invMeta: "4 Idiomas · Historial local · CSV fiscal · PDF",
    tsDesc: "Divisor exacto de hilos de X (280 caracteres ponderados EN + CJK).",
    snapDesc: "Convierte notas en tarjetas 2x para X y LinkedIn.",
    hcDesc: "Tarjetas multilingües de Navidad, Resumen 2026 y 2027.",
    openFree: "Abrir gratis",
    proBtn: "Pro $9 (Todo)",
    p1Title: "Compruébalo tú mismo (apaga el Wi-Fi)",
    p1Desc: "HTML/CSS/JS puros sin servidores ni rastreadores.",
    p2Title: "Una clave de $9 desbloquea TODO",
    p2Desc: "Funciones principales gratis siempre. Pago único de $9 para SafeMask Pro + QuickInvoice Pro.",
    p3Title: "Carga instantánea",
    p3Desc: "Sin cuentas ni límites diarios de subida.",
    footerText: 'TinyTools Studio · Creado en público por <a href="https://x.com/orangemsk" target="_blank" rel="noopener">@orangemsk en X</a>',
  },
};

function detectLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && DICT[saved]) return saved;
  } catch {}
  const nav = (navigator.language || "en").toLowerCase();
  if (nav.startsWith("zh")) return "zh";
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("es")) return "es";
  return "en";
}

function applyLang(lang) {
  const pack = DICT[lang] || DICT.en;
  document.documentElement.lang = lang;
  document.title = pack.pageTitle;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const k = el.dataset.i18n;
    if (pack[k]) el.textContent = pack[k];
  });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const k = el.dataset.i18nHtml;
    if (pack[k]) el.innerHTML = pack[k];
  });
  const sel = document.getElementById("langSelect");
  if (sel) sel.value = lang;
}

const sel = document.getElementById("langSelect");
applyLang(detectLang());
if (sel) {
  sel.addEventListener("change", () => {
    const next = sel.value;
    try { localStorage.setItem(LANG_KEY, next); } catch {}
    applyLang(next);
  });
}
