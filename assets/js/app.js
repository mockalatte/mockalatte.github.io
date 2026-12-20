(function () {
  // Mobile navbar toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Reusable tab switcher helper
  function bindTabs(tabAttr, paneAttr) {
    const tabButtons = document.querySelectorAll(`[${tabAttr}]`);
    const panes = document.querySelectorAll(`[${paneAttr}]`);
    if (!tabButtons.length || !panes.length) return;

    tabButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute(tabAttr);

        tabButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        panes.forEach((pane) => {
          pane.classList.toggle('active', pane.getAttribute(paneAttr) === target);
        });
      });
    });
  }

  bindTabs('data-preview-tab', 'data-preview-pane');
  bindTabs('data-quick-tab', 'data-quick-pane');

  // Reusable clipboard copy helper
  function bindCopyButton(btnId, sourceId, defaultLabel) {
    const btn = document.getElementById(btnId);
    const source = document.getElementById(sourceId);
    if (!btn || !source) return;

    const isIconBtn = Boolean(btn.querySelector('.icon-copy'));

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        if (isIconBtn) {
          btn.classList.add('is-copied');
          btn.setAttribute('title', 'Copied!');
        } else {
          btn.textContent = 'Copied!';
        }
      } catch {
        if (!isIconBtn) {
          btn.textContent = 'Copy failed';
        }
      }
      setTimeout(() => {
        if (isIconBtn) {
          btn.classList.remove('is-copied');
          btn.setAttribute('title', defaultLabel);
        } else {
          btn.textContent = defaultLabel;
        }
      }, 1600);
    });
  }

  bindCopyButton('copyDockerCmdBtn', 'quickDockerCmd', 'Copy command');
  bindCopyButton('copyJarCmdBtn', 'quickJarCmd', 'Copy command');
  bindCopyButton('copyQuickStartBtn', 'quickStartCmd', 'Copy command');

  // Scroll to top shortcut
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      scrollTopBtn.classList.toggle('is-visible', window.scrollY > 360);
    };

    window.addEventListener('scroll', toggleScrollTop, { passive: true });
    toggleScrollTop();

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
})();
