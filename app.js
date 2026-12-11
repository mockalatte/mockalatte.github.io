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

  // Interactive Workspace Preview tabs
  const tabButtons = document.querySelectorAll('[data-preview-tab]');
  const panes = document.querySelectorAll('[data-preview-pane]');

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-preview-tab');

      tabButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      panes.forEach((pane) => {
        pane.classList.toggle('active', pane.getAttribute('data-preview-pane') === target);
      });
    });
  });

  // Reusable clipboard copy helper
  function bindCopyButton(btnId, sourceId, defaultLabel) {
    const btn = document.getElementById(btnId);
    const source = document.getElementById(sourceId);
    if (!btn || !source) return;

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source.textContent.trim());
        btn.textContent = 'Copied!';
      } catch {
        btn.textContent = 'Copy failed';
      }
      setTimeout(() => {
        btn.textContent = defaultLabel;
      }, 1600);
    });
  }

  bindCopyButton('copyQuickStartBtn', 'quickStartCmd', 'Copy');
  bindCopyButton('copyHeroJsonBtn', 'heroJsonSnippet', 'Copy JSON');
})();
