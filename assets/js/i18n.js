(function () {
  const SUPPORTED_LANGS = ['it', 'en', 'es', 'fr', 'de', 'pt', 'zh', 'ja'];
  const DEFAULT_LANG = 'it';
  const STORAGE_KEY = 'revivedisk_lang';

  let currentDict = {};
  let fallbackDict = {};
  let currentLang = DEFAULT_LANG;

  function resolveByPath(obj, path) {
    if (!obj || !path) return undefined;
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  function detectInitialLang() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (urlLang && SUPPORTED_LANGS.includes(urlLang.toLowerCase())) {
      return urlLang.toLowerCase();
    }

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (_) { /* localStorage disabilitato in modalità restrittive */ }

    const navLangs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || DEFAULT_LANG];
    for (const raw of navLangs) {
      const short = raw.toLowerCase().split('-')[0];
      if (SUPPORTED_LANGS.includes(short)) return short;
    }

    return DEFAULT_LANG;
  }

  async function fetchLocale(lang) {
    const res = await fetch(`./assets/locales/${lang}.json`, { cache: 'no-cache' });
    if (!res.ok) throw new Error(`Locale ${lang} HTTP ${res.status}`);
    return res.json();
  }

  function t(key, fallbackText = '') {
    const val = resolveByPath(currentDict, key);
    if (val !== undefined) return val;
    const fb = resolveByPath(fallbackDict, key);
    if (fb !== undefined) return fb;
    return fallbackText;
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    // 1. Testo puro (sicuro contro XSS)
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = t(key);
      if (translated) el.textContent = translated;
    });

    // 2. HTML controllato (per grassetti o <code> da dizionario locale affidabile)
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      const translated = t(key);
      if (translated) el.innerHTML = translated;
    });

    // 3. Attributi (alt, placeholder, title, aria-label, ecc.)
    document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
      const pairs = el.getAttribute('data-i18n-attr').split(',');
      pairs.forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => s.trim());
        if (!attr || !key) return;
        const translated = t(key);
        if (translated) el.setAttribute(attr, translated);
      });
    });

    // 4. <title> e Meta tag dinamici in base alla pagina
    const pageMeta = document.querySelector('meta[name="i18n-page"]');
    if (pageMeta) {
      const pageKey = pageMeta.getAttribute('content');
      const pageTitle = t(`pages.${pageKey}.title`);
      const pageDesc = t(`pages.${pageKey}.description`);
      if (pageTitle) {
        document.title = pageTitle;
        const ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) ogTitle.setAttribute('content', pageTitle);
      }
      if (pageDesc) {
        const descMeta = document.querySelector('meta[name="description"]');
        const ogDesc = document.querySelector('meta[property="og:description"]');
        if (descMeta) descMeta.setAttribute('content', pageDesc);
        if (ogDesc) ogDesc.setAttribute('content', pageDesc);
      }
    }

    const select = document.getElementById('langSelect');
    if (select) select.value = currentLang;
  }

  async function setLanguage(lang, syncUrl = true) {
    const target = SUPPORTED_LANGS.includes(lang) ? lang : DEFAULT_LANG;

    try {
      if (!Object.keys(fallbackDict).length) {
        fallbackDict = await fetchLocale(DEFAULT_LANG);
      }
      currentDict = target === DEFAULT_LANG ? fallbackDict : await fetchLocale(target);
      currentLang = target;
    } catch (err) {
      console.warn('[ReviveDisk i18n] Impossibile caricare il file locale, mantengo il fallback HTML:', err);
      currentDict = fallbackDict;
      currentLang = target;
    }

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}

    if (syncUrl && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', currentLang);
      window.history.replaceState({}, '', url.toString());
    }

    applyTranslations();
  }

  window.ReviveI18n = { t, setLanguage, getLang: () => currentLang };

  document.addEventListener('DOMContentLoaded', () => {
    const initial = detectInitialLang();
    const select = document.getElementById('langSelect');
    if (select) {
      select.value = initial;
      select.addEventListener('change', (e) => setLanguage(e.target.value, true));
    }
    // Se la lingua iniziale è già 'it' ed è quella dell'HTML, aggiorna comunque per coerenza/URL
    setLanguage(initial, false);
  });
})();