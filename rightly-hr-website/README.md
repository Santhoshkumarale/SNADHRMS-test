# Rightly HR – Product Website

A professional, modern, responsive marketing website for the **Rightly HR** HRMS platform.

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Lucide React Icons

## Getting Started

```bash
cd rightly-hr-website
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Live Demo

After GitHub Pages is enabled (Settings → Pages → Source: **GitHub Actions**), the public demo is:

**https://santhoshkumarale.github.io/SNADHRMS-test/**

Example pages:

- Home: https://santhoshkumarale.github.io/SNADHRMS-test/
- Modules: https://santhoshkumarale.github.io/SNADHRMS-test/modules
- Request Demo: https://santhoshkumarale.github.io/SNADHRMS-test/request-demo

Pushes to `feature/rightly-hr-website` or `master` that touch `rightly-hr-website/` trigger an automatic deploy.


| Page | Route |
|------|-------|
| Home | `/` |
| About | `/about` |
| Modules | `/modules` |
| Features | `/features` |
| Benefits | `/benefits` |
| Contact Us | `/contact` |
| Request Demo | `/request-demo` |
| Module Detail | `/modules/:moduleId` (e.g. `/modules/recruitment`) |

## Animations

- Scroll-triggered reveal animations on all sections
- Animated counters and progress bars in hero dashboard
- Floating gradient orbs and page transitions
- Staggered card animations with hover glow effects
- Interactive workflow timelines on module detail pages

## Module Detail Pages

Each of the 18 HRMS modules has a dedicated detail page with:
- Animated hero with stats
- Key features grid
- Workflow timeline (where applicable)
- Benefits and use cases
- Related modules
- Demo CTA

## Build for Production

```bash
npm run build
npm run preview
```

## Branch

Developed on branch: `feature/rightly-hr-website`
