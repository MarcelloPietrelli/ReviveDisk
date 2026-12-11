(function () {
  function initReviveUI() {
    // 1. Menu mobile accessibile
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
      const closeMenu = () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      };

      menuToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', String(isOpen));
      });

      navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) {
          closeMenu();
          menuToggle.focus();
        }
      });
    }

    // 2. Delegazione click globale per Tab, FAQ e Copia Comandi
    document.addEventListener('click', async (e) => {
      // --- TAB GUI / CLI ---
      const tab = e.target.closest('[role="tab"]');
      if (tab) {
        const tabList = tab.closest('[role="tablist"]');
        const allTabs = tabList ? Array.from(tabList.querySelectorAll('[role="tab"]')) : [];
        allTabs.forEach((t) => {
          const selected = t === tab;
          t.setAttribute('aria-selected', String(selected));
          t.setAttribute('tabindex', selected ? '0' : '-1');
          const panelId = t.getAttribute('aria-controls');
          const panel = panelId ? document.getElementById(panelId) : null;
          if (panel) {
            panel.hidden = !selected;
            panel.style.display = selected ? 'block' : 'none';
          }
        });
        return;
      }

      // --- ACCORDION FAQ ---
      const faqBtn = e.target.closest('.faq-q');
      if (faqBtn) {
        const expanded = faqBtn.getAttribute('aria-expanded') === 'true';
        const answerId = faqBtn.getAttribute('aria-controls');
        const answer = answerId ? document.getElementById(answerId) : null;
        const icon = faqBtn.querySelector('.faq-icon');

        faqBtn.setAttribute('aria-expanded', String(!expanded));
        if (answer) {
          answer.hidden = expanded;
          answer.style.display = expanded ? 'none' : 'block';
        }
        if (icon) icon.textContent = expanded ? '+' : '−';
        return;
      }

      // --- COPIA COMANDI ---
      const copyBtn = e.target.closest('[data-copy-btn]');
      if (copyBtn) {
        const box = copyBtn.closest('.cli-box');
        const cmdEl = box ? box.querySelector('.cmd-text') : null;
        if (!cmdEl) return;

        const text = cmdEl.textContent.trim();
        const getLabel = (k, def) => (window.ReviveI18n ? window.ReviveI18n.t(k, def) : def);

        try {
          await navigator.clipboard.writeText(text);
          copyBtn.textContent = getLabel('cli.copied', 'Copiato!');
        } catch (_) {
          const tmp = document.createElement('textarea');
          tmp.value = text;
          tmp.setAttribute('readonly', '');
          tmp.style.position = 'absolute';
          tmp.style.left = '-9999px';
          document.body.appendChild(tmp);
          tmp.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(tmp);
          copyBtn.textContent = ok ? getLabel('cli.copied', 'Copiato!') : getLabel('cli.copyError', 'Errore');
        }

        setTimeout(() => {
          copyBtn.textContent = getLabel('cli.copy', 'Copia');
        }, 1600);
      }
    });

    // 3. Navigazione da tastiera sui Tab (Frecce Sinistra / Destra)
    document.addEventListener('keydown', (e) => {
      const currentTab = document.activeElement && document.activeElement.closest('[role="tab"]');
      if (!currentTab || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return;

      const tabList = currentTab.closest('[role="tablist"]');
      const tabs = tabList ? Array.from(tabList.querySelectorAll('[role="tab"]')) : [];
      if (!tabs.length) return;

      const idx = tabs.indexOf(currentTab);
      const nextIdx = e.key === 'ArrowRight'
        ? (idx + 1) % tabs.length
        : (idx - 1 + tabs.length) % tabs.length;

      e.preventDefault();
      tabs[nextIdx].focus();
      tabs[nextIdx].click();
    });
	
	// 4. Fallback avatar se l'immagine non è raggiungibile
    const avatarImg = document.querySelector('.avatar-img');
    if (avatarImg) {
      const showFallback = () => {
        avatarImg.hidden = true;
        const fallback = avatarImg.nextElementSibling;
        if (fallback) fallback.hidden = false;
      };
      avatarImg.addEventListener('error', showFallback);
      if (avatarImg.complete && avatarImg.naturalWidth === 0) {
        showFallback();
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initReviveUI);
  } else {
    initReviveUI();
  }
})();