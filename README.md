# Z-portfolio

Next.js 14 (App Router) + Sanity, deployed on Vercel. Routes: `/en`, `/ar`, `/{locale}/projects/{slug}`, `/studio`.

## Setup
1. `cp .env.example .env.local` and fill the values.
2. `npm install && npm run dev`.

## Environment (also set on Vercel: Project → Settings → Environment Variables)
- `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`
- `NEXT_PUBLIC_SITE_URL` – the live https URL, no trailing slash. Drives canonicals, hreflang, sitemap, JSON-LD.
- `SANITY_API_WRITE_TOKEN` – server only (view counter).
- `SANITY_REVALIDATE_SECRET` – server only. Same value goes into the Sanity webhook.

## Content refresh (ISR)
Pages are cached for 1 hour and refreshed instantly by a Sanity webhook:
Sanity → manage.sanity.io → API → Webhooks → URL `https://YOUR-DOMAIN/api/revalidate`, method POST, trigger on create/update/delete, secret = `SANITY_REVALIDATE_SECRET`.

## The office room
`components/room/` renders the illustrated office on the home page. Server-rendered markup (`scene.ts`), scoped styles (`room.css`), interaction script (`initRoom.ts`), strings in `strings.ts` (en + ar). All text comes from Sanity: Site Settings (frame photo/caption, bookmarks, LinkedIn posts), Notebook Pages, Projects, Experience. Real sections stay below the room (`#about #projects #resume #contact`) as the crawlable text.

## Chess
Set "chess.com username" in Site Settings. The laptop and phone chess apps then show your live rapid, blitz and bullet ratings (public chess.com API, cached 1 hour).
