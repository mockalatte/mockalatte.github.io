# Mockalatte Website

Official product landing page and documentation site for **[Mockalatte](https://github.com/singgihcperdana/mockalatte)**, a self-hosted, multi-port HTTP mock server manager built on Java 21, Spring Boot, and WireMock.

- **Live Site:** https://mockalatte.github.io
- **Main Repository:** https://github.com/singgihcperdana/mockalatte

## What's Inside

- **`index.html`**: Product landing page covering key features, workspace preview (Mock Editor, API Playground, Global Request Logs), workflow, Quick Start (Docker & Source/JAR), and documentation links.
- **`user-guide.html` & `architecture.html`**: Live Markdown documentation pages rendered client-side (`marked`, `DOMPurify`, and `Mermaid`) directly from `USER_GUIDE.md` and `ARCHITECTURE.md` in the main Mockalatte repository, complete with a Table of Contents sidebar and Light/Dark theme toggle.
- **`assets/`**: Static stylesheets (`styles.css`, `docs.css`), modular scripts (`app.js`, `docs.js`), logos, and UI screenshots.

## Local Preview

Because `user-guide.html` and `architecture.html` load Markdown files via `fetch()`, serve the folder over HTTP rather than opening files directly via `file://`:

```bash
python -m http.server 1111
```

Then open `http://localhost:1111`.
