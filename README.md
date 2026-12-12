# Haarvi Patel — Fashion Portfolio

A responsive editorial portfolio with six project stories, individual photographs and sketches, a filterable gallery, scroll animations, an accessible image viewer, and email and LinkedIn links.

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
- `src/stories.mjs`: curated research images, artwork, colour notes and narrative sections for each project.
- `src/render.mjs`: home page and shared HTML layout.
- `src/project-template.mjs`: native HTML project stories with separate research, development and outcome sections.
- `src/styles.css`: layout, responsive breakpoints, local fonts and reduced-motion styles.
- `src/stories.css`: editorial project layouts, individual artwork galleries and mobile study navigation.
- `src/app.js`: GSAP/ScrollTrigger, Lenis, project filters, mobile menu and image viewer.
- `public/assets/`: individual photographs and artwork extracted from the source portfolio.
- `scripts/build.mjs`: generates seven static HTML pages and copies only the assets those pages reference. Guards prevent PDF links, document embeds and legacy slide exports from reaching the website.
- `scripts/serve.mjs`: Node.js development server with live reload and PDF range support.

Run `npm run build` from the workspace root to build the static site. No external API, database or live font service is required. Local changes are not automatically pushed or deployed.

## Render V1 preview

Deploy this project directory as a **Static Site**, using `npm ci && npm run build` as the build command and `dist` as the publish directory. The `render.yaml` blueprint contains these settings. Automatic deployments are off so the shared V1 preview stays unchanged while local revisions continue.

## Original portfolio

The source PDF at `../Fashion 2.pdf` is unchanged and is used as reference material only. `scripts/extract-portfolio.py` extracts original embedded images and separates individual artwork from source contact sheets. It requires Python with `pypdf` and Pillow, and does not render PDF pages or create a downloadable document. Extraction provenance and contact sheets are stored under ignored `tmp/editorial-source/`. Normal website development does not require Python.
