# Project For Good — website

The public site for Project For Good, a team of SFU software engineers building websites and web apps for local non-profits and small businesses, free of charge.

Built with **Next.js (App Router) + TypeScript**. Styling is plain CSS driven by design tokens from the Project For Good design system — no CSS framework.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (static)
npm run typecheck
```

## Where things live

| Path | What |
| --- | --- |
| `content/site.ts` | **All homepage copy**: nav, hero, process steps, projects, team, FAQ, footer, contact email. Edit this first. |
| `app/page.tsx` | The homepage, composed from components in section order. |
| `app/layout.tsx` | Fonts (Geist via the `geist` package), metadata, skip link. |
| `app/opengraph-image.tsx` | The card shown when the site is linked elsewhere, built from the hero copy and photo. |
| `app/icon.tsx`, `app/apple-icon.tsx` | Browser tab and home screen icons (drawn in `lib/brand-icon.tsx`). |
| `app/robots.ts`, `app/sitemap.ts` | Search engine files. Add new pages to the sitemap. |
| `app/tokens.css` | Design tokens as CSS variables (light + dark via `prefers-color-scheme`). |
| `app/components.css` | Component and layout styles, all built on the tokens. |
| `components/` | `NavBar`, `Hero`, `SectionHeader`, `ImpactList`, `ProcessSteps`, `ProjectCard`, `TeamStrip`, `FAQ`, `CTABand`, `Footer`, `StructuredData`, `Button`, `Eyebrow`, `Tag`, `Wordmark`. |
| `public/hero-vancouver-dusk.jpg` | Hero background (a crop of the old site's photo; replace with the full-resolution original). |

## Before launch

- [x] Real projects and team in `content/site.ts` (ShowtimExotics, Little Papillon, Little Light Castle; Armin, Bardya, Felix, Nathan).
- [x] `CONTACT_EMAIL` set to forgoodinitiative@gmail.com; GitHub footer link points at github.com/forgoodinitiative.
- [ ] Add team roles and headshots (#8), and more projects as they ship. Screenshots go in `public/projects/`.
- [ ] Add Instagram / LinkedIn to the footer once those accounts exist.
- [ ] Swap in the full-resolution hero photo (`public/hero-vancouver-dusk.jpg`, same filename). It also backs the link preview, so check that text still reads at `/opengraph-image`.
- [x] Link previews, canonical URL, sitemap and structured data point at https://forgoodinitiative.org (`SITE_URL` in `content/site.ts`).
- [ ] Link Little Light Castle (`href` in `content/site.ts`) once its new site is live.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com/new); no config needed. Any static host also works after `npm run build`.
