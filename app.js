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

  // Simulated Playground "Send Request"
  const sendBtn = document.getElementById('simSendBtn');
  const resultEl = document.getElementById('simPlaygroundResult');
  const statusEl = document.getElementById('simStatusBadge');

  function makeFakeUuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }

  function formatNow() {
    const d = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  if (sendBtn && resultEl && statusEl) {
    sendBtn.addEventListener('click', () => {
      sendBtn.disabled = true;
      sendBtn.textContent = 'Sending...';

      setTimeout(() => {
        const latency = 95 + Math.floor(Math.random() * 45);
        const stock = 12 + Math.floor(Math.random() * 88);
        const payload = {
          requestId: makeFakeUuid(),
          productId: 42,
          name: 'Caramel Oat Latte',
          price: 42000,
          inStock: stock,
          servedAt: formatNow()
        };

        statusEl.textContent = `200 OK · ${latency} ms`;
        resultEl.textContent = JSON.stringify(payload, null, 2);

        sendBtn.disabled = false;
        sendBtn.textContent = 'Send Request';
      }, 220);
    });
  }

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

  bindCopyButton('copyCurlBtn', 'curlCommand', 'Copy cURL');
  bindCopyButton('copyQuickStartBtn', 'quickStartCmd', 'Copy');
})();
