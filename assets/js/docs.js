import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';

const THEME_KEY = 'mockalatte_docs_theme';
const docsMain = document.querySelector('.docs-main');
const container = document.getElementById('markdownContent');
const tocEl = document.getElementById('docsToc');
const themeBtn = document.getElementById('themeToggleBtn');
const themeLabel = document.getElementById('themeToggleLabel');

const rawUrl = container?.dataset.rawUrl;
const githubUrl = container?.dataset.githubUrl;
const rawBaseUrl = rawUrl ? rawUrl.slice(0, rawUrl.lastIndexOf('/') + 1) : '';

function getTheme() {
  return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
}

function applyThemeClass(theme) {
  const isDark = theme === 'dark';
  if (docsMain) docsMain.classList.toggle('docs-dark', isDark);
  if (themeLabel) themeLabel.textContent = isDark ? 'Light' : 'Dark';
}

async function renderMermaid(theme) {
  const nodes = container?.querySelectorAll('.mermaid');
  if (!nodes || !nodes.length) return;

  mermaid.initialize({
    startOnLoad: false,
    theme: theme === 'dark' ? 'dark' : 'neutral'
  });

  nodes.forEach((node) => {
    if (!node.dataset.mermaidSrc) {
      node.dataset.mermaidSrc = node.textContent;
    } else {
      node.removeAttribute('data-processed');
      node.textContent = node.dataset.mermaidSrc;
    }
  });

  await mermaid.run({ nodes });
}

function buildToc() {
  if (!tocEl || !container) return;
  const headings = Array.from(container.querySelectorAll('h2, h3'));
  if (!headings.length) {
    tocEl.innerHTML = '<p class="docs-toc-empty">No sections found.</p>';
    return;
  }

  const usedIds = new Set();
  const links = headings.map((heading) => {
    const slug =
      heading.textContent
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-') || 'section';
    let uniqueSlug = slug;
    let idx = 2;
    while (usedIds.has(uniqueSlug)) {
      uniqueSlug = `${slug}-${idx++}`;
    }
    usedIds.add(uniqueSlug);
    heading.id = uniqueSlug;

    const link = document.createElement('a');
    link.href = `#${uniqueSlug}`;
    link.className = heading.tagName === 'H3' ? 'toc-link toc-sub' : 'toc-link';
    link.textContent = heading.textContent;
    return { heading, link };
  });

  tocEl.innerHTML = '';
  links.forEach(({ link }) => tocEl.appendChild(link));

  const setActive = (id) => {
    links.forEach(({ heading, link }) => {
      link.classList.toggle('active', heading.id === id);
    });
  };
  setActive(links[0].heading.id);

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.find((e) => e.isIntersecting);
      if (visible) setActive(visible.target.id);
    },
    { rootMargin: '-90px 0px -65% 0px', threshold: 0 }
  );
  links.forEach(({ heading }) => observer.observe(heading));
}

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

const renderer = new marked.Renderer();
const defaultCode = renderer.code.bind(renderer);

renderer.code = (token) => {
  const lang = (token.lang || '').trim().toLowerCase();
  if (lang === 'mermaid') {
    return `<div class="mermaid">${escapeHtml(token.text)}</div>`;
  }
  return defaultCode(token);
};

marked.use({ renderer });

let currentTheme = getTheme();
applyThemeClass(currentTheme);

if (themeBtn) {
  themeBtn.addEventListener('click', async () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, currentTheme);
    applyThemeClass(currentTheme);
    await renderMermaid(currentTheme);
  });
}

if (container && rawUrl) {
  try {
    const res = await fetch(rawUrl);
    if (!res.ok) throw new Error('Failed to load markdown');
    const md = await res.text();
    container.innerHTML = DOMPurify.sanitize(marked.parse(md), {
      ADD_TAGS: ['div'],
      ADD_ATTR: ['class']
    });
    if (rawBaseUrl) {
      container.querySelectorAll('img').forEach((img) => {
        const src = img.getAttribute('src');
        if (src && !/^(https?:|data:|\/\/)/i.test(src)) {
          img.setAttribute('src', new URL(src, rawBaseUrl).href);
        }
      });
    }
    buildToc();
    await renderMermaid(currentTheme);
  } catch {
    const fallbackLink = githubUrl
      ? `<a href="${githubUrl}" target="_blank" rel="noopener noreferrer" class="text-link">View documentation on GitHub</a>`
      : 'View documentation on GitHub';
    container.innerHTML = `<p>Unable to load documentation. ${fallbackLink}.</p>`;
    if (tocEl) tocEl.innerHTML = '';
  }
}
