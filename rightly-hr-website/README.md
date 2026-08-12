# Rightly HR – Product Website

A professional, modern, responsive marketing website for the **Rightly HR** HRMS platform. Built as a single-page application (SPA) with client-side routing, scroll animations, module detail pages, and a GitHub Pages deployment pipeline.

---

## Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| **UI framework** | [React 19](https://react.dev/) | Component-based UI |
| **Language** | [TypeScript 6](https://www.typescriptlang.org/) | Type-safe development |
| **Build tool** | [Vite 8](https://vite.dev/) | Fast dev server and production bundling |
| **Styling** | [Tailwind CSS v4](https://tailwindcss.com/) | Utility-first CSS via `@tailwindcss/vite` |
| **Routing** | [React Router 7](https://reactrouter.com/) | Client-side navigation (`BrowserRouter`) |
| **Icons** | [Lucide React](https://lucide.dev/) | Consistent icon set |
| **Linting** | [Oxlint](https://oxc.rs/docs/guide/usage/linter) | Fast static analysis |
| **Hosting** | [GitHub Pages](https://pages.github.com/) | Static site hosting |
| **CI/CD** | [GitHub Actions](https://github.com/features/actions) | Build and deploy on push |

### Key libraries & patterns

- **Vite + React plugin** — HMR, optimized production builds
- **Custom animation system** — scroll reveals, counters, sequential drops, mascots (`AnimateOnScroll`, `SequentialDrop`, etc.)
- **Static asset paths** — `publicUrl()` helper for GitHub Pages base path (`/SNADHRMS-test/`)
- **SPA routing on GitHub Pages** — `404.html` copy of `index.html` for direct URL access

### Repository layout

```
rightly-hr-website/
├── public/          # Static assets (logo, hero SVGs, cursors)
├── src/
│   ├── components/  # UI, sections, animations, mascot, layout
│   ├── data/      # Modules, features, navigation, hero config
│   ├── hooks/     # useInView for scroll animations
│   ├── pages/     # Route-level page components
│   └── utils/     # publicUrl and helpers
├── .github/workflows/deploy-rightly-hr-website.yml  # Deploy pipeline (repo root)
└── vite.config.ts   # Vite + Tailwind; base path from VITE_BASE_PATH
```

---

## Getting Started (Local Development)

**Prerequisites:** Node.js 20+ (22 recommended)

```bash
cd rightly-hr-website
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Other scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run preview` | Serve production build locally |
| `npm run lint` | Run Oxlint |

Local builds use base path `/`. GitHub Pages builds use `/SNADHRMS-test/`.

---

## Deployment Process

The site is deployed automatically to **GitHub Pages** via GitHub Actions.

### Live demo URL

**https://santhoshkumarale.github.io/SNADHRMS-test/**

Example pages:

- Home: https://santhoshkumarale.github.io/SNADHRMS-test/
- Modules: https://santhoshkumarale.github.io/SNADHRMS-test/modules
- Module detail: https://santhoshkumarale.github.io/SNADHRMS-test/modules/recruitment
- Request Demo: https://santhoshkumarale.github.io/SNADHRMS-test/request-demo

### One-time GitHub Pages setup

1. Open the repo on GitHub → **Settings** → **Pages**
2. Under **Build and deployment** → **Source**, choose **Deploy from a branch**
3. Set **Branch** to `gh-pages` and folder to **`/ (root)`**
4. Save

### How automatic deployment works

Workflow file: `.github/workflows/deploy-rightly-hr-website.yml`

**Triggers:**

- Push to `feature/rightly-hr-website` or `master` when files under `rightly-hr-website/` or the workflow change
- Manual run via **Actions** → **Deploy Rightly HR Website** → **Run workflow**

**Pipeline steps:**

1. Checkout repository
2. Install Node.js 22 and run `npm ci` in `rightly-hr-website/`
3. Build with `VITE_BASE_PATH=/SNADHRMS-test/` so assets and routes work on GitHub Pages
4. Copy `dist/index.html` → `dist/404.html` (SPA fallback for React Router)
5. Publish `dist/` to the **`gh-pages`** branch using [peaceiris/actions-gh-pages](https://github.com/peaceiris/actions-gh-pages)

GitHub Pages then serves the site at `https://<username>.github.io/SNADHRMS-test/`.

### Manual deploy (optional)

```bash
cd rightly-hr-website
npm ci
set VITE_BASE_PATH=/SNADHRMS-test/   # Windows CMD
# export VITE_BASE_PATH=/SNADHRMS-test/   # macOS/Linux
npm run build
cp dist/index.html dist/404.html     # macOS/Linux; use Copy-Item on Windows
# Push dist/ contents to gh-pages branch, or rely on the GitHub Action
```

For local testing of the production build:

```bash
npm run build
npm run preview
```

---

## Pages & Routes

| Page | Route |
|------|-------|
| Home | `/` |
| About | `/about` |
| Modules | `/modules` |
| Module Detail | `/modules/:moduleId` (e.g. `/modules/recruitment`) |
| Features | `/features` |
| Benefits | `/benefits` |
| Contact Us | `/contact` |
| Request Demo | `/request-demo` |
| Mobile App | `/mobile-app` |

---

## Features

- 18 HRMS module detail pages with heroes, workflows, and related modules
- Scroll-triggered animations, counters, floating orbs, and page transitions
- HR assistant mascots on header/hero pages; category accents on module cards
- Custom branded cursor (desktop), mobile app preview, AI capability section
- Fully responsive layout with Tailwind CSS

---

## Branch

Developed on: **`feature/rightly-hr-website`**

Base branch: **`master`**

---

## Related project

The main HRMS backend (ASP.NET) lives in `SNADHRMSPROJECT/` in this repository and is separate from this marketing site.
