window.REVIVEDISK_CONFIG = {
  githubUser: 'MarcelloPietrelli',
  repoName: 'ReviveDisk',
  version: '1.0.0',
  get repoUrl() {
    return `https://github.com/${this.githubUser}/${this.repoName}`;
  },
  get releaseUrl() {
    return `${this.repoUrl}/releases/latest`;
  },
  get issuesUrl() {
    return `${this.repoUrl}/issues`;
  },
  get profileUrl() {
    return `https://github.com/${this.githubUser}`;
  }
};

(function renderSharedLayout() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const isActive = (target) => (path === target ? 'aria-current="page"' : '');

  const headerEl = document.getElementById('site-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="nav-inner">
        <a href="./index.html" class="brand">
          <img src="./assets/img/favicon.svg" alt="" width="34" height="34" aria-hidden="true" />
          <span>ReviveDisk</span>
        </a>

        <div class="nav-controls">
          <nav aria-label="Navigazione principale">
            <ul class="nav-links" id="navLinks">
              <li><a href="./index.html" ${isActive('index.html')} data-i18n="nav.home">Home</a></li>
              <li><a href="./how-it-works.html" ${isActive('how-it-works.html')} data-i18n="nav.howItWorks">Come funziona &amp; CLI</a></li>
              <li><a href="./about.html" ${isActive('about.html')} data-i18n="nav.about">Chi sono &amp; Privacy</a></li>
              <li><a href="./download.html" ${isActive('download.html')} class="nav-cta" data-i18n="nav.cta">Scarica Gratis</a></li>
            </ul>
          </nav>

          <div>
            <label for="langSelect" class="sr-only" data-i18n="nav.langLabel">Lingua</label>
            <select id="langSelect" class="lang-select" data-i18n-attr="aria-label:nav.langLabel" aria-label="Lingua">
              <option value="it">🇮🇹 IT</option>
              <option value="en">🇬🇧 EN</option>
              <option value="es">🇪🇸 ES</option>
              <option value="fr">🇫🇷 FR</option>
              <option value="de">🇩🇪 DE</option>
              <option value="pt">🇵🇹 PT</option>
              <option value="zh">🇨🇳 中文</option>
              <option value="ja">🇯🇵 日本語</option>
            </select>
          </div>

          <button class="menu-toggle" id="menuToggle" type="button"
                  aria-expanded="false" aria-controls="navLinks"
                  data-i18n-attr="aria-label:a11y.openMenu" aria-label="Apri menu di navigazione">
            <span aria-hidden="true">☰</span>
          </button>
        </div>
      </div>
    `;
  }

  const footerEl = document.getElementById('site-footer');
  if (footerEl) {
    footerEl.innerHTML = `
      <div class="container">
        <p data-i18n-html="footer.copyright">
          <strong>ReviveDisk</strong> &copy; 2026 Marcello &mdash; Freeware per Windows (uso personale e commerciale gratuito).
        </p>
        <p class="disclaimer" data-i18n="footer.disclaimer">
          Il software viene fornito "così com'è" ("AS IS"), senza garanzie esplicite o implicite. Il recupero effettivo dipende dallo stato fisico del supporto e dall'eventuale sovrascrittura dei cluster.
        </p>
      </div>
    `;
  }

  // Collega automaticamente tutti gli URL configurabili presenti nella pagina corrente
  document.querySelectorAll('[data-config-href]').forEach((el) => {
    const key = el.getAttribute('data-config-href');
    if (window.REVIVEDISK_CONFIG[key]) {
      el.setAttribute('href', window.REVIVEDISK_CONFIG[key]);
    }
  });
})();