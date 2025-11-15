## StoryBit Streaming Dashboard

A Next.js 14 App Router experience that recreates a simplified streaming dashboard (Netflix/Hulu style) using the public OMDb API. It ships with Tailwind styling, server components for data fetching, and dynamic detail pages for every movie.

### Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS with custom theme tokens
- OMDb REST API (server-side fetch with revalidation & curated catalogs)
- Deployed to Vercel (instructions below)

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```
2. **Configure environment variables**
   ```bash
   cp .env.local.example .env.local
   # add your OMDb API key (free, 1k requests/day)
   ```
3. **Run the dev server**
   ```bash
   npm run dev
   ```
4. Visit [http://localhost:3000](http://localhost:3000)

## Environment Variables

| Name           | Description                                |
| -------------- | ------------------------------------------ |
| `OMDB_API_KEY` | OMDb API key (free tier: 1,000 requests/day) |

Make sure the key is added in both `.env.local` and the Vercel dashboard (`Project Settings → Environment Variables`) before deploying.

## Project Structure
```
app/
  layout.tsx          # App shell & metadata
  page.tsx            # Home dashboard (server component)
  movie/[id]/page.tsx # Dynamic movie detail
components/
  Header.tsx, HeroBanner.tsx, MovieRow.tsx, MovieCard.tsx
lib/
  omdb.ts             # API helpers & cache policies
  catalog.ts          # Curated catalog metadata + tagging
types/
  movie.ts            # Strong typing for OMDb responses
```

## Features Checklist
- [x] App Router + TypeScript + Tailwind setup
- [x] Hero banner with top movie & CTA
- [x] Reusable `MovieRow` client component (horizontal scroll with snap + controls)
- [x] Dynamic `/movie/[id]` route with metadata, synopsis, and stats
- [x] Similar-movie carousel on detail page
- [x] OMDb API integration with env protection, catalog tagging, and filtered rows
- [x] Custom theming + responsive layout
- [x] README + AI report for submission

## Deployment (Vercel)
1. Push the repo to GitHub.
2. Import into Vercel and select the project.
3. Add `OMDB_API_KEY` to the project’s environment variables.
4. Deploy – Vercel detects the Next.js app automatically.

## Scripts
| Command        | Description                           |
| -------------- | ------------------------------------- |
| `npm run dev`  | Start local dev server                |
| `npm run build`| Production build                      |
| `npm run start`| Serve the production build            |
| `npm run lint` | Lint using Next.js ESLint config      |

## Notes
- All movie data originates from OMDb; keep the 1,000 req/day limit in mind (each row fetches curated IMDb IDs).
- The UI uses client components only when interactivity is required (header search bar, carousel controls).
- Lighthouse and accessibility best practices were considered (semantic markup, alt text, focusable controls).

For AI tooling usage, see [`AI_Report.md`](AI_Report.md).
