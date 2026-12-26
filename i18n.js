const LANG_KEY = "tt_lang";

const DICT = {
  en: {
    pageTitle: "TinyTools Studio — 100% Offline Privacy Utilities (Zero Uploads)",
    navCta: "Follow @orangemsk on X →",
    heroPill: "0 KB UPLOADED · WORKS IN AIRPLANE MODE · ZERO SIGNUP",
    heroTitle: "Offline privacy tools for real-world files.",
    heroSub: "Never upload IDs, contracts, tax invoices, or secret screenshots to sketchy cloud sites again. Everything executes locally in your browser.",
    flagshipLabel: "FLAGSHIP PRIVACY UTILITIES",
    helpersLabel: "CREATOR HELPERS",
    tagFlagship: "FLAGSHIP · OFFLINE",
    tagTax: "FREELANCE · TAX SEASON",
    tagHelper: "UTILITY",
    tagSeasonal: "SEASONAL",
    smDesc: "Permanently pixelate or blackout sensitive regions, apply anti-misuse ID watermarks, and inspect/strip hidden EXIF & GPS metadata — 0 KB uploaded, works in Airplane Mode.",
    smMeta: "EXIF/GPS Audit · Pixel-Burn · EN/中文/日本語/ES · Zero Branding",
    invDesc: "Create clean, multi-currency freelance PDF invoices in 30 seconds with local auto-save, tax, discount, and smart +7d due dates. Financial data never leaves your browser.",
    invMeta: "USD / EUR / GBP / CNY · Local Auto-Save · PDF Print",
    tsDesc: "Exact X 280 weighted char splitter for EN + CJK + URLs with copy checklists.",
    snapDesc: "Turn notes & threads into clean 2x visual cards for X and LinkedIn.",
    hcDesc: "Multi-language Christmas, 2026 Recap & New Year 2027 cards.",
    openFree: "Open Free Tool",
    proBtn: "Pro $9",
    p1Title: "Verify It Yourself (Turn Off Wi-Fi)",
    p1Desc: "Pure client-side HTML/CSS/JS with zero tracking or backend servers. Open DevTools → Network or disconnect Wi-Fi to confirm 0 bytes leave your machine.",
    p2Title: "Zero Subscriptions ($9 Once)",
    p2Desc: "Core privacy & productivity features stay free forever. Optional $9 lifetime Pro key via Gumroad unlocks batch & power workflows.",
    p3Title: "Instant Load, Zero Login",
    p3Desc: "No accounts, no email walls, no daily upload caps. Open the page and solve the problem in seconds.",
    footerText: 'TinyTools Studio · Built in public by <a href="https://x.com/orangemsk" target="_blank" rel="noopener">@orangemsk on X</a>',
  },
  zh: {
    pageTitle: "TinyTools Studio — 断网可用的本地隐私实用工具箱",
    navCta: "关注 X @orangemsk →",
    heroPill: "0 KB 上传 · 飞行模式可用 · 零注册零后端",
    heroTitle: "只做真正解决隐私痛点的断网小工具。",
    heroSub: "身份证、护照、合同、财务发票和含密钥的截图，再也不用冒险传到陌生网站。所有操作 100% 在你自己的浏览器本地完成。",
    flagshipLabel: "主力离线隐私工具",
    helpersLabel: "创作者辅助工具",
    tagFlagship: "主力 · 断网可用",
    tagTax: "自由职业 · 报税季",
    tagHelper: "小工具",
    tagSeasonal: "节日限定",
    smDesc: "不可逆像素打码/实心涂黑 + 证件防盗用水印 + 二进制检测并彻底抹除照片隐藏的 EXIF/GPS 定位——0 KB 上传，断网也能用，免费版无工具品牌水印。",
    smMeta: "EXIF/GPS 体检 · 像素烧录 · 中/英/日/西 · 免费无水印",
    invDesc: "30 秒生成清爽多币种自由职业者 PDF 发票，本地自动记住开票方信息，支持税费、折扣与智能账期，财务数据绝不离开你的设备。",
    invMeta: "USD / EUR / GBP / CNY · 本地自动保存 · PDF 打印",
    tsDesc: "精准按 X 官方规则计算中英混排 280 加权字符，自动分段防漏发。",
    snapDesc: "把笔记与长推转成清爽的 2x 社交配图。",
    hcDesc: "多语言圣诞、2026 年度复盘与 2027 新年/年賀状贺卡。",
    openFree: "免费打开使用",
    proBtn: "Pro $9",
    p1Title: "敢让你关 Wi-Fi 自测",
    p1Desc: "纯前端零追踪零后台。打开浏览器开发者工具 Network 面板或直接断网，就能验证没有任何字节离开你的电脑。",
    p2Title: "拒绝月费（$9 一次买断）",
    p2Desc: "核心隐私和实用功能永久免费；只有批量队列、满屏平铺防 AI 裁剪水印等进阶需求才用 $9 买断解锁。",
    p3Title: "秒开即用，无需登录",
    p3Desc: "没有注册弹窗、没有每日次数限制，打开就能解决手头麻烦。",
    footerText: 'TinyTools Studio · 由 <a href="https://x.com/orangemsk" target="_blank" rel="noopener">X @orangemsk</a> 公开打造',
  },
  ja: {
    pageTitle: "TinyTools Studio — 送信ゼロ・オフライン動作のプライバシーWebツール",
    navCta: "X @orangemsk をフォロー →",
    heroPill: "送信 0 KB · 機内モード動作 · 登録不要",
    heroTitle: "大切な書類を守る、完全ローカル実用ツール。",
    heroSub: "身分証・契約書・請求書・APIキー画面を外部サーバーへ送信する必要はありません。すべてブラウザ内で完結します。",
    flagshipLabel: "主力オフラインツール",
    helpersLabel: "クリエイター補助",
    tagFlagship: "主力 · オフライン",
    tagTax: "請求書 · 確定申告",
    tagHelper: "ツール",
    tagSeasonal: "季節限定",
    smDesc: "不可逆モザイク/黒塗り・本人確認用の不正利用防止透かし・写真内のEXIF/GPSメタデータ自動診断と完全削除。送信0KB。",
    smMeta: "EXIF/GPS診断 · 完全黒塗り · 日/英/中/西 · ロゴ無し",
    invDesc: "多通貨対応PDF請求書を30秒で作成。発行者情報はブラウザ内に自動保存、財務データは外部送信ゼロ。",
    invMeta: "USD / EUR / GBP / JPY · 自動保存 · PDF印刷",
    tsDesc: "日英中混在のXスレッドを280加重文字数ルールで正確に分割。",
    snapDesc: "メモやスレッドを高解像度カードに変換。",
    hcDesc: "多言語クリスマス・2026振り返り・2027年賀状。",
    openFree: "無料で使う",
    proBtn: "Pro $9",
    p1Title: "Wi-Fiを切って検証可能",
    p1Desc: "純粋なHTML/CSS/JSのみ。外部送信もトラッキングもゼロで安心です。",
    p2Title: "サブスク不要（$9 買い切り）",
    p2Desc: "基本機能は永久無料。一括処理など上位機能のみ$9の買い切り。",
    p3Title: "即起動・ログイン不要",
    p3Desc: "登録やメール認証なしで数秒で作業完了。",
    footerText: 'TinyTools Studio · Built in public by <a href="https://x.com/orangemsk" target="_blank" rel="noopener">@orangemsk on X</a>',
  },
  es: {
    pageTitle: "TinyTools Studio — Herramientas privadas 100% offline",
    navCta: "Sigue a @orangemsk en X →",
    heroPill: "0 KB SUBIDOS · MODO AVIÓN · SIN REGISTRO",
    heroTitle: "Herramientas offline para archivos reales.",
    heroSub: "No subas documentos de identidad, contratos ni facturas a sitios desconocidos. Todo ocurre localmente en tu navegador.",
    flagshipLabel: "UTILIDADES PRINCIPALES DE PRIVACIDAD",
    helpersLabel: "AYUDANTES PARA CREADORES",
    tagFlagship: "PRINCIPAL · OFFLINE",
    tagTax: "FREELANCE · FACTURAS",
    tagHelper: "UTILIDAD",
    tagSeasonal: "TEMPORADA",
    smDesc: "Pixela o tacha datos irreversiblemente, añade marcas de agua anti-uso indebido y borra metadatos EXIF/GPS ocultos — 0 KB subidos.",
    smMeta: "Auditoría EXIF/GPS · Pixelado real · EN/中文/日本語/ES",
    invDesc: "Facturas PDF multimoneda en 30 segundos con autoguardado local, impuestos y descuentos.",
    invMeta: "USD / EUR / GBP / CNY · Autoguardado · PDF",
    tsDesc: "Divisor exacto de hilos de X (280 caracteres ponderados EN + CJK).",
    snapDesc: "Convierte notas en tarjetas 2x para X y LinkedIn.",
    hcDesc: "Tarjetas multilingües de Navidad, Resumen 2026 y 2027.",
    openFree: "Abrir gratis",
    proBtn: "Pro $9",
    p1Title: "Compruébalo tú mismo (apaga el Wi-Fi)",
    p1Desc: "HTML/CSS/JS puros sin servidores ni rastreadores.",
    p2Title: "Sin suscripciones ($9 único)",
    p2Desc: "Funciones principales gratis siempre. Pago único de $9 para procesamiento por lotes.",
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
