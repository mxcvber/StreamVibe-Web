# State

**Docs synced to:** `32b8f21` (audited 2026-12-05). To see what changed since:
`git log --oneline 32b8f21..HEAD` and `git diff -M --stat 32b8f21 HEAD -- src`.

## Built

`/`, `/movies`, `/movies/all`, `/movies/genres/[slug]`, `/movies/genres/[slug]/top-ten`,
`/movies/[id]` (hero, description, info sidebar, cast and crew), `/support` and
`/subscriptions`.

## Placeholders waiting on the backend

- `featuredMovies` (the Movies hero) uses local backdrops and copy. Its Play Now links to
  `/movies/<id>` with the films' TMDB ids. It needs a featured endpoint.
- `trendingViews` holds fixed view counts until plays are tracked.
- The genre cards on the home page and in "Our Genres" use local poster art. "Popular Top 10 In
  Genres" already uses the API.
- `sendSupportMessage` validates the message and then discards it, because the API has no
  support endpoint yet.
- Inert buttons: Play Now and the bookmark on the movie page; the watchlist button on the
  Movies hero; search and notifications in the header.
- The movie page's StreamVibe rating card reads "No ratings yet": `streamVibeRating` stays
  null until reviews exist, and the card fills in by itself then.
- Yearly plan prices (ten months' price) and FAQ answers 2–8.

## Not built yet

Seen in the code or in Figma; StreamVibe is movies only, so the Figma Shows pages are out of
scope (`design.md`). The order is the author's call. The backend schema already models users,
reviews, watchlist items, plans and subscriptions, but the API serves only the carousel and
movie endpoints so far.

- Movie page reviews, and the author's planned credits section. The API has no reviews
  endpoint yet.
- The person profile page, `/people/[id]`, which the cast and crew cards already link to. The
  API has no person endpoint yet.
- Auth (`proxy.ts`), subscriptions with Stripe (owned by the backend), search and
  notifications.

## Known issues

- `/terms`, `/privacy` and `/cookies` (linked from the footer) return 404, and so does every
  `/people/<id>` link on the movie page until the profile page exists.
- The plan cards and the free-trial banner link to `/subscriptions?plan=…&trial=true`, and
  the page ignores both parameters.
- `npm run lint` reports 5 `react-hooks/refs` errors in `phone-select.tsx`, which reads
  `country.value` and `country.ref` during render. The author keeps that style (2026-12-05);
  destructuring the field in the signature would clear them.
