# Architecture

How the frontend fits together. It names symbols rather than paths, so search for any of them;
"Where things live" maps the folders.

## Rendering model

- Next 16 with Cache Components. Every route prerenders a **static shell**. Data read at
  request time renders inside `<Suspense>` holes, with skeletons as fallbacks.
- Server components that read API data call `await connection()` first, so `next build` never
  calls the API.
- Data functions are cached per argument (`'use cache'` + `cacheLife('hours')` + `cacheTag`).
  Movie data changes only when the backend's TMDB import runs, so an hour is plenty;
  `revalidateTag(tag, 'max')` refreshes a tag on demand. New Releases, Trending Now and the
  genre pages (released movies only) also change as dates pass: the API compares release dates
  with each request's "today", so a movie becomes eligible for any of them within an hour of
  its release date.

## Data flow

```
server component → await connection() → get*() ('use cache') → api (Axios, server-only)
  → NestJS /api/v1 → response DTO → to*() mapper → UI shape → cards
browser "Load more" → MovieGrid → bound Server Action (validates args) → the same get*()
```

Client components receive rendered output or plain data, never API access.

## Routes

| Route | Composition | Data → endpoint | Cache tag |
| --- | --- | --- | --- |
| `/` | `Hero`, `CategoriesSection`, `DevicesSection`, `FaqSection`, `PlansSection`, `FreeTrialBanner` | local only | — |
| `/movies` | `MoviesHero`, then `MainCatalog` in a `CatalogBox`: `GenresRow` (local), `TopGenresRow`, `TrendingRow`, `NewReleasesRow`, `MustWatchRow` | `getTopInGenres` → `/carousel/top-in-genres`, `getTrendingNowMovies` → `/carousel/trending-now`, `getNewReleases` → `/carousel/new-releases`, `getMustWatchMovies` → `/carousel/must-watch` | `top-in-genres`, `trending-now`, `new-releases`, `must-watch` |
| `/movies/all` | `CatalogBox` > `MovieBrowser` (reads `searchParams`): `CatalogToolbar` (`Sorting`, `Rating`) over `AllMovies` → `MovieGrid` | `getMovies` → `/movies?sort&rating&cursor`, paged by `loadMoreMovies` | `movies` |
| `/movies/genres/[slug]` | `CatalogBox` > `GenreMovies` → `MovieGrid` | `getGenreMovies` → `/movies/:id/genre?cursor`, paged by `loadMoreGenreMovies` | `genre-movies` |
| `/movies/genres/[slug]/top-ten` | `CatalogBox` > `TopTenMovies` | `getGenreTopTenMovies` → `/movies/:id/genre/top-ten` | `genre-top-ten` |
| `/movies/[id]` | `MovieDetailContent` (awaits `params` inside Suspense, calls `getMovie` once, maps it with `toMovieDetail` and hands each section its chunk): `MovieDetailHero`, then `MovieDetailBody` with `MovieDescription`, `MovieInfo` (the sidebar) and `MovieCastCrew`. `MovieDetailSkeleton` is the fallback. `generateMetadata` sets the title, falling back to the layout's "Movies" when the request fails | `getMovie` → `/movies/:id` (404 → `null` → `notFound()`) | `movie-detail` |
| `/support` | `ContactSection` (`ContactForm` → `sendSupportMessage`), `FaqSection`, `FreeTrialBanner` | none yet | — |
| `/subscriptions` | `PlansSection`, `PlanComparisonSection` (`#features`, the footer's "Features" link; `PlanComparisonTable` from `lg`, `PlanComparisonTabs` below), `FreeTrialBanner` | local only | — |

- A genre slug resolves through `findGenre` (the local `genres` table) to the TMDB genre id the
  API expects. The API doesn't return genre names.
- The footer's anchors (`siteConfig.footer`) point at ids on the pages: the home sections'
  `categories`, `devices`, `pricing` and `faq`, the Movies rows' headings `genres`, `trending`,
  `new-releases` and `must-watch`, and `/subscriptions#features`. Rename them together.
- The root layout is `SiteHeader` (floating over the page), `<main>`, `SiteFooter` and
  Sonner's `Toaster`. `MoviesLayout` only sets the title template.

## Client boundary

`'use client'` sits only where it's needed:
- carousels: `Carousel`, `RowCarousel`, `PeopleCarousel`, `HeroCarousel`, `CarouselProgress`,
  and the autoplay and reduced-motion hooks
- `MovieGrid`, `CatalogToolbar` (and `Sorting` and `Rating`, which only it imports), `MainNav`,
  `MobileNav`
- `ContactForm`, `FormContent` and the form's fields
- the Radix-based primitives, `Field` (its `FieldError` uses `useMemo`) and `Toaster`

Every card is a server component. `PersonCard` renders the client `Tooltip` parts around its
link.

## Building blocks

- Layout: `Container`, `SiteHeader`, `SiteFooter`, `SectionHeading`.
- Carousels: `RowCarousel` is the shell for `GenreCarousel`, `TopGenresCarousel`,
  `TrendingCarousel`, `NewReleasesCarousel` and `MustWatchCarousel`. `HeroCarousel` is separate,
  and so is `PeopleCarousel`, the movie page's Cast and Crew box.
- Cards: `GenreCard`, `TopGenresCard` (the "Top 10 In" card), `TrendingMovieCard`,
  `NewReleaseMovieCard` and `MustWatchMovieCard` render only their contents. Their carousels
  wrap each in `CardWrapper` (the `Link` and `Card`, with the hover border and focus ring) and
  set its padding and `href`. `MovieCard`, the browse grids' card, wraps itself in
  `CardWrapper` (`/movies/<id>`), since no carousel does. `MovieCardPoster` is every movie
  card's poster, and `MovieChip` the Trending and Must-Watch cards' chips. `StarRating` draws
  the stars in `RatingChip` (the Must-Watch rating pill), `MovieCard` and the movie page's
  `RatingCard`. `RatingChip` isn't a `MovieChip`: that sizes every icon inside it to 20/24px,
  and the pill holds five 14/18px stars. `PersonCard` (a cast or crew member: photo, caption
  and a name tooltip) is its own link to `/people/<id>`.
- Backdrops: `PosterMosaic`. `Hero`, `FreeTrialBanner` and `ContactPosterBox` fill it with local
  art from `posterMosaic(rows, columns)`. `Hero` also passes `visible`, which shows only 2×4 of
  its 4×9 below `lg` and 3×6 below `2xl`. The genre cards pass their genre's four posters cast
  to `PosterSrc`: local art in `GenreCard`, TMDB URLs in `TopGenresCard`.
- Lists: `MovieGrid` (paged) and `TopTenMovies` (fixed), laid out by the same literal grid
  classes as `MovieGridSkeleton`.
- Frames and messages: `CatalogBox`, `CatalogRowHeading`, `CatalogRowMessage`, `BrowseMessage`,
  `MovieDetailFrame` (the movie page's top frame: the hero, its skeleton and the page-wide load
  error) and `MovieDetailBody` (the grid of sections below it).
- Skeletons: `CatalogRowSkeleton` (the shared row frame) and its wrappers
  `TopGenresRowSkeleton`, `TrendingRowSkeleton`, `NewReleasesRowSkeleton` and
  `MustWatchRowSkeleton`, then `MovieGridSkeleton`, `MovieBrowserFallback` and
  `MovieDetailSkeleton` (`MovieDetailHeroSkeleton`, `MovieDescriptionSkeleton`,
  `MovieInfoSkeleton` and `MovieCastCrewSkeleton`).

## Local data

- Real, or copy from the design: `genres` (TMDB ids, slugs and names; routing depends on
  them), `siteConfig` (nav and footer), `plans` and `planFeatures`, `faq` questions, `devices`,
  `countries`.
- `genres` lists all 19 TMDB movie genres. The first five (Action, Adventure, Comedy, Drama,
  Horror) are Figma's first carousel page with its exact posters, and the rest follow
  alphabetically with posters picked loosely from the same pool. Keep that order.
- Placeholders until the API provides them: `featuredMovies` (the Movies hero),
  `trendingViews`, the poster art from `poster()` and `posterMosaic()`, yearly prices and FAQ
  answers 2–8. See `state.md`.
- The poster art is 54 Figma exports (`poster-01…54.webp`). 01–36 are the hero mosaic in
  Figma's order, nine to a row, and 37–54 appear only in genre cards. `posterMosaic` numbers
  tiles row by row from 01, so only nine columns reproduce the hero's rows.

## Patterns

- **Literal classes.** Components write their classes in the markup; `cva` variants exist only
  in the shadcn primitives. Values several files share (the movie card box, the browse grid,
  each skeleton's copy of its card) are repeated, and `components.md` lists the copies to
  change together. Class sets reused across components are `@layer components` classes in
  `globals.css`.
- **`to*` mappers.** Plain functions turn an API DTO into a UI shape (`toTrendingMovies`,
  `toCatalogMovies`). Components never format API data, and data functions never shape it
  for the UI.
- **A view in chunks.** `toMovieDetail` returns the movie page's `MovieDetailView` as one
  chunk per section (`hero`, `description`, `info`, `cast`, `crew`). Each section takes only
  its own, typed by index (`movieHero: MovieDetailView["hero"]`).
- **One layout for content and skeleton.** `MovieDetailBody` takes the sections as slots, and
  both `MovieDetailContent` and `MovieDetailSkeleton` fill it, as `MovieDetailFrame` serves the
  hero and its skeleton, so nothing shifts when the data streams in.
- **One folder per row.** `TopGenresRow`, `TrendingRow`, `NewReleasesRow` and `MustWatchRow`
  each load, map and render their own error and empty states. Each row's carousel, card and
  skeleton sit beside it in `main-catalog/<row>-catalog/`; there is no generic row.
- **Bound Server Action.** The server parent binds the list's arguments
  (`loadMoreMovies.bind(null, filters)`). `MovieGrid` only knows `loadMoreAction(cursor)`, so one
  grid serves every list.
- **URL as state.** Filters live in the query string. `CatalogToolbar` pushes them,
  `useOptimistic` shows the press at once, and a keyed `<Suspense>` remounts the grid.
- **Embla as an external store.** Carousel state is read with `useSyncExternalStore` instead
  of being copied into React state from effects.
- **Container queries.** Cards are `@container`, so chips compact by card width, not
  viewport width.
- **Caller-set CSS variables.** `PosterMosaic` reads `--mosaic-gap` (20px by default), which a
  caller overrides once in its `className` (`Hero`, `GenreCard`, `TopGenresCard`).
- **Pseudo-element hit areas.** `before:` and `after:` insets enlarge tap targets without
  moving the layout.
- **`box-content` container.** `Container` keeps 1596px of content with the gutters outside
  it, so the desktop gutter falls out of centring.

## Where things live

```text
src/
  app/          page.tsx (home), layout.tsx and globals.css; every other page in (pages)/
  api/          the server-only API layer: client, data functions, response types
  features/     self-contained features: browse-movies/, contact-form/
  components/
    icons/      the Figma SVG exports
    shared/     components several pages use, with the shadcn primitives in ui/
    pages/      components one page uses: home/, movies/, subscriptions/, support/
  data/         local data and siteConfig
  hooks/        the carousel hooks (autoplay, scrub, reduced motion)
  lib/          cn, the carousel and movie page mappers, formatters and small helpers
  types/        types other modules import
```

- `(pages)/` is a route group, so URLs don't include it. Home stays at `src/app/page.tsx`,
  beside the root layout.
- A feature folder holds what its feature needs: Server Actions in `actions.ts`, types in
  `types.ts`, helpers in `lib/` and its `components/`. `browse-movies/` keeps the "All Movies"
  pieces in `components/all-movies/` and the toolbar in `all-movies/toolbar/`; `contact-form/`
  adds `schemas.ts` and `data.ts`.
- `src/components/shared/` keeps single components at its root (`Container`, `CardWrapper`,
  `CatalogBox`, `PosterMosaic`, `SectionHeading`, …) and groups the rest in `header/`,
  `footer/`, `faq/`, `plans/`, `row-carousel/`, `genre-carousel/` and `ui/`, where
  `components.json` points the shadcn CLI.
- `src/components/pages/movies/` has `hero/` (the Movies hero), `detail/` (the movie page) and
  `main-catalog/`. `detail/` keeps `MovieDetailContent` (which loads the movie),
  `MovieDetailFrame`, `MovieDetailBody` and `MovieDetailSkeleton` at its root, then one folder
  per section with its skeleton: `hero/`, `description/`, `info/` (the sidebar) and
  `cast-crew/`. `main-catalog/` has `MainCatalog` (in `movies-catalog.tsx`), `GenresRow` and
  the pieces the rows share, plus one folder per API row (`top-genres-catalog/`,
  `trending-catalog/`, `new-releases-catalog/`, `must-watch-catalog/`) with its row, carousel,
  card and skeleton.
  `pages/home/` keeps `DevicesSection` and `DeviceCard` in `devices/`.
- A type that other modules import goes in `src/types/`, in a file named after its module
  (`site-config.ts`, `plans.ts`) or the feature it serves (`convert-movie.ts`, the shapes
  `src/lib/to-movies.ts` returns). Three kinds stay beside their code: `Genre` with `genres` in
  `src/data/genres.ts`, the API response aliases in `src/api/types.ts`, and a feature's types in
  its own `types.ts`. A type used only in its own file stays there, unexported (`SocialLink`).
- The carousel and movie page `to*` mappers are in `src/lib/to-movies.ts`; the browse grids' are
  in `src/features/browse-movies/lib/to-movies.ts`.
