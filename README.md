# Haarvi Patel — Fashion Portfolio

A responsive editorial portfolio with six project stories, a filterable gallery, scroll animations, an accessible image viewer, email and LinkedIn links, and a downloadable portfolio.

## Run locally

From `E:\Haarvi_Portfolio`, run:

```powershell
npm run dev
```

Open `http://localhost:4173`. The server prints a Network address for previewing on another device on the same Wi-Fi. Keep the terminal running. Changes to `src/` and `public/` rebuild and reload the preview automatically.

In VS Code, **Tasks: Run Task → Portfolio: npm run dev** starts the same development server in a dedicated terminal.

For a fresh checkout, install packages first with `npm --prefix fashion-portfolio install`.

## Edit the portfolio

- `src/content.mjs`: biography, contacts and all project content.
- `src/render.mjs`: home and project-page HTML templates.
- `src/styles.css`: layout, responsive breakpoints, local fonts and reduced-motion styles.
- `src/app.js`: GSAP/ScrollTrigger, Lenis, project filters, mobile menu and image viewer.
- `public/assets/`: extracted and optimized portfolio photography, research boards and PDF.
- `scripts/build.mjs`: generates seven complete static HTML pages in `dist/` and copies local assets.
- `scripts/serve.mjs`: Node.js development server with live reload and PDF range support.

Run `npm run build` from the workspace root to build the static site. No external API, database or live font service is required. Nothing has been deployed.

## Render V1 preview

Deploy this project directory as a **Static Site**, using `npm ci && npm run build` as the build command and `dist` as the publish directory. The `render.yaml` blueprint contains these settings. Automatic deployments are off so the shared V1 preview stays unchanged while local revisions continue.

## Original portfolio

The source PDF at `../Fashion 2.pdf` is unchanged. The web copy preserves all 36 pages and selectable text, with compressed and deduplicated images. `scripts/extract-portfolio.py` regenerates the extracted images and web PDF; it requires Python with `pypdf` and Pillow, plus Poppler's `pdftoppm`. Normal website development does not require Python.
