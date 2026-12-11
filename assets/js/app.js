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

  bindCopyButton('copyQuickStartBtn', 'quickStartCmd', 'Copy command');
})();
