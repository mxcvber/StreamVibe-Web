---
paths:
  - src/api/**
  - src/lib/**
  - src/components/**
  - src/app/**
  - src/features/**
---

# Data fetching

The frontend reads from the StreamVibe NestJS API (`../api`), never from TMDB directly. The
project uses **Cache Components** (`cacheComponents: true` in `next.config.ts`).

## The API client

- Every call goes through the shared Axios instance `api`. Use `fetch` only after explaining why.
- `API_URL` (from `web/.env`, including `/api/v1`) is server-only. Never prefix it with
  `NEXT_PUBLIC_`, and import API modules only from server code. They start with
  `import 'server-only'`.
- `api` checks `API_URL` in a request interceptor, not at import, so a build without it passes.
- Response types (`MovieDetail`, `MovieList`, …) are generated from the API's OpenAPI document.
  `npm run api:types` turns `../api/openapi.json` into `src/api/schema.d.ts`; `src/api/types.ts`
  aliases each schema under its name without `Dto`, grouped by area (common, carousel, movie);
  a new alias goes in its group. Rerun it after the API's `openapi.json`
  changes, and never edit `schema.d.ts` by hand. When a DTO is renamed, its alias stops
  type-checking: rename the alias to match, and its importers with it.
- What the fields mean (units, nulls, order) is in `../api/.claude/docs/architecture.md`
  ("Fields"), not on the types.

## Data functions

One module per API area. Each exported function:

```ts
export async function getTopInGenres(): Promise<CarouselTopInGenres[]> {
  "use cache"
  cacheLife("hours")
  cacheTag("top-in-genres")

  const { data } = await api.get<CarouselTopInGenres[]>("/carousel/top-in-genres")
  return data
}
```

- Always pair `'use cache'` with a `cacheLife` profile and a `cacheTag`. On-demand refresh is
  `revalidateTag(tag, 'max')`. The arguments are part of the cache key.
- Return plain data (`response.data`), never the Axios response. Cached values are serialized.
- `getMovie` returns `null` on a 404 so the page can call `notFound()`. The null is cached like
  a movie; any other failure throws.
- Map API shapes to UI shapes in a separate `to*` helper (`toGenreTopCards`), not inside the
  data function or the component. Stars are `Math.round(voteAverage) / 2` (Figma draws only
  full, half and empty stars), and dates format with `timeZone: 'UTC'`.
- `toGenreTopCards` drops a genre with fewer than four posters: its card's 2×2 mosaic needs
  four. In the card shapes (`src/types/convert-movie.ts`), `null` hides a chip: a movie with
  no runtime, or a trending card past the 20 `trendingViews` entries, which has no views.
  `TrendingMovie.runtime` carries `long` and `short` forms for the chip's narrow-card
  compaction (`design.md`).
- `toMovieDetail` maps the whole movie page into `MovieDetailView`'s chunks. Its `hero` takes
  the backdrop, or the poster for the few movies TMDB has no backdrop for, both at `original`:
  the frame is up to 1596px wide, wider than any smaller size of either. A `null` `tagline`
  hides the tagline. In `info`, `null` or `[]` hides an item: the release date (long month),
  runtime, origin countries (`formatCountry`), genres, budget and revenue (`formatMoney`,
  compact USD) and the homepage, kept only for `http(s)` URLs and shown as its hostname.
  Ratings are out of 5: TMDB's stars use the shared formula and its score is `voteAverage / 2`
  to one decimal; StreamVibe's (already 1–5) round to half stars and stay `null` until reviews
  exist. A cast member's `role` is the character, a crew member's the jobs joined with ", ".
- Posters are TMDB paths. Build URLs with `tmdbPosterUrl`, `tmdbBackdropUrl` or
  `tmdbProfileUrl` (people's photos), at the smallest size that covers the tile at 2× DPR.

## Components that read API data

Reference implementation: `TopGenresRow`.

- The async server component calls `await connection()` before reading. Then `next build`
  never calls the API, and a failed request is never baked into the prerendered page.
- Render it inside `<Suspense>` with a skeleton sized like the loaded content. Pass `params`
  or `searchParams` down unawaited and await them inside the boundary.
- Catch request errors in the component. Log them with `console.error`, and render the row's
  heading with a short inline message so the rest of the page still works. Map inside the
  `try` too, so a malformed item shows the message instead of failing the page.
- `notFound()` throws: call it outside the `try`, or the `catch` swallows it.
- `TopGenresRow`, `TrendingRow`, `NewReleasesRow` and `MustWatchRow` each load, map and render
  their own states, and keep their carousel, card and skeleton in their own folder. There is no
  generic row.
- Parse URL input before it reaches the API, which answers anything invalid with a 400.
  `parseMovieFilters` falls back to the defaults, and `parseMovieId` rejects anything but a
  positive Postgres `integer`, so a bad id shows the not-found page instead of the load error.
- Paging, Server Actions and grids: `browse.md`.
