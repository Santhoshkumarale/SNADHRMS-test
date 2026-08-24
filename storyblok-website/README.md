# Simple React + Storyblok Website

A small CMS-driven company website for **Northline**. It shows the basic path from Storyblok content to React components and routes.

Home, About, Services, and Blog load Storyblok stories. Blog details load a post by slug. The contact form is validated in the browser and does not call a backend.

If no Storyblok token is set, the app renders local demo content so you can still walk through the pages.

## Technologies

- React
- TypeScript
- Vite
- Storyblok
- `@storyblok/react`
- React Router
- CSS

## Install

```bash
cd storyblok-website
npm install
```

## Configure Storyblok

1. Create a Storyblok space.
2. Open **Settings → Access Tokens** and copy a **Preview** token.
3. Note the space **region** (`eu`, `us`, `ca`, `au`, or `cn`).
4. In Storyblok, create the components listed below.
5. Create stories with these slugs:

| Route | Story slug |
| --- | --- |
| `/` | `home` |
| `/about` | `about` |
| `/services` | `services` |
| `/blog` | `blog` |
| `/blog/:slug` | `blog/<slug>` |

Put blog posts in a `blog` folder. Use the `blog_post` content type.

6. In the Visual Editor, set the preview URL to `http://localhost:5173/`.

## Configure the access token

Copy the example env file and add your token. Do not commit a real token.

```bash
cp .env.example .env
```

```
VITE_STORYBLOK_ACCESS_TOKEN=your_preview_token
VITE_STORYBLOK_REGION=eu
```

Restart the Vite server after changing `.env`.

## Create Storyblok components

Create these blocks in Storyblok. Field names must match.

### page (content type)

- `body` — Blocks (nestable components)

Use `page` for Home, About, Services, and Blog.

### hero (nestable)

- `title` — Text
- `subtitle` — Text
- `description` — Textarea
- `image` — Asset
- `buttonText` — Text
- `buttonLink` — Text (example: `/services`)

### service (nestable)

- `title` — Text
- `description` — Textarea
- `image` — Asset
- `buttonText` — Text (optional)
- `buttonLink` — Text (optional)

### services_grid (nestable)

- `title` — Text
- `services` — Blocks, restricted to `service`

### team_member (nestable)

- `name` — Text
- `designation` — Text
- `image` — Asset
- `description` — Textarea

### team_grid (nestable)

- `title` — Text
- `members` — Blocks, restricted to `team_member`

### blog_post (content type)

- `title` — Text
- `slug` — Text
- `featuredImage` — Asset
- `excerpt` — Textarea
- `author` — Text
- `publishedDate` — Date/time
- `content` — Richtext
- `category` — Text

Create each article as `blog/<slug>`.

### cta (nestable)

- `title` — Text
- `description` — Textarea
- `buttonText` — Text
- `buttonLink` — Text

### Extra nestable blocks used by the demo pages

These are small helpers so intro, mission, vision, and “why choose us” can come from Storyblok too.

**text_section**

- `title` — Text
- `description` — Textarea

**why_choose_us**

- `title` — Text
- `items` — Blocks of `feature`

**feature**

- `title` — Text
- `description` — Textarea

### Example Home body

`hero` → `text_section` → `services_grid` → `why_choose_us` → `cta`

React maps those Storyblok names to:

- `hero` → `Hero.tsx`
- `service` → `ServiceCard.tsx`
- `cta` → `CTA.tsx`
- `page` → `Page.tsx` (renders the `body` field)

Each block uses `storyblokEditable()` so the Visual Editor can highlight it.

## Run

```bash
cd storyblok-website
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

Other scripts:

```bash
npm run build
npm run preview
npm run lint
```

## Languages

The app reads `language_codes` from Storyblok (`cdn/spaces/me`). Default content has no prefix; additional languages use URL prefixes:

| Language | URL example |
| --- | --- |
| Default (EN) | `/about` |
| Spanish | `/es/about` |
| German | `/de/about` |

Story fetches pass `language=es` / `language=de` to the CDN API. Translate stories in the Storyblok editor for each field.

Use the **EN / ES / DE** control in the header to switch.

## Routes

- `/` and `/es`, `/de`
- `/about`, `/es/about`, `/de/about`
- `/services`, `/blog`, `/blog/:slug`, `/contact` (same language prefixes)
- any other path shows a 404 page

## Storyblok Visual Editor

The SDK is initialized in `src/main.tsx` with `storyblokInit`, `apiPlugin`, and the component map.

Pages fetch a story, then `useStoryblokState()` keeps it in sync with the bridge. Nested blocks render through `StoryblokComponent`.

If the preview iframe is blocked, allow `localhost:5173` in the Storyblok space preview settings. HTTPS is optional for local preview; use it if your space requires it.

## Remaining manual Storyblok setup

This repository cannot create the Storyblok space for you. You still need to:

1. Create the space and components
2. Add the access token to `.env`
3. Publish Home, About, Services, Blog, and a few blog posts
4. Point the Visual Editor preview URL at the Vite server
