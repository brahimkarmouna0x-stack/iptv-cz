# IPTV CZ

A modern IPTV subscription platform built with Next.js 16, React 19, and Tailwind CSS v4.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **React:** 19.2
- **Styling:** Tailwind CSS v4
- **Language:** TypeScript
- **Icons:** Lucide React

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Environment variables

All optional at build time — every consumer falls back gracefully when a variable
is missing (see `src/lib/settings.ts` and `src/lib/tmdb.ts`). Set the ones you need
in Vercel's Project Settings → Environment Variables (or a local `.env.local`).

| Variable | Purpose | Required for |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Live WhatsApp phone number lookup |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key | Live WhatsApp phone number lookup |
| `NEXT_PUBLIC_FALLBACK_PHONE` | E.164 phone number without `+` (e.g. `31...`) | Fallback when Supabase is unset/unreachable |
| `REVALIDATE_SECRET` | Bearer token to authorize `POST /api/revalidate` | On-demand ISR revalidation of the phone number |
| `NEXT_PUBLIC_TMDB_API_KEY` | TMDB API key | `/popular` trending movies/series + search |
| `NEXT_PUBLIC_SPORTSDB_API_KEY` | TheSportsDB API key (defaults to public demo key `123`) | Reserved; not currently fetched |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 measurement ID | GA4 tracking (skipped if unset) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container ID | GTM (skipped if unset) |

Without `NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_ANON_KEY`, the WhatsApp
button and contact links still work off `NEXT_PUBLIC_FALLBACK_PHONE`. Without
`NEXT_PUBLIC_TMDB_API_KEY`, `/popular` falls back to static placeholder content.

## Deployment

Deploy to [Vercel](https://vercel.com/new) with zero config — just connect your GitHub repo
and set the environment variables above.

## License

Private project.
