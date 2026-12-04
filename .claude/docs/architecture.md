# Architecture

How the frontend fits together. It names symbols rather than paths, so search for any of them.
The folder layout is being reorganised; see "Where things live".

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
| `/movies/[id]` | `MovieDetailHero` (awaits `params` inside Suspense); `generateMetadata` sets the title, falling back to the layout's "Movies" when the request fails | `getMovie` → `/movies/:id` (404 → `null` → `notFound()`) | `movie-detail` |
| `/support` | `ContactSection` (`ContactForm` → `sendSupportMessage`), `FaqSection`, `FreeTrialBanner` | none yet | — |
| `/subscriptions` | `PlansSection`, `PlanComparisonSection` (`#features`, the footer's "Features" link; `PlanComparisonTable` from `lg`, `PlanComparisonTabs` below), `FreeTrialBanner` | local only | — |

- A genre slug resolves through `findGenre` (the local `genres` table) to the TMDB genre id the
  API expects. The API doesn't return genre names.
- The root layout is `SiteHeader` (floating over the page), `<main>`, `SiteFooter` and
  Sonner's `Toaster`. `MoviesLayout` only sets the title template.

## Client boundary

`'use client'` sits only where it's needed:
- carousels: `Carousel`, `RowCarousel`, `HeroCarousel`, `CarouselProgress`, and the autoplay and
  reduced-motion hooks
- `MovieGrid`, `CatalogToolbar` (and `Sorting` and `Rating`, which only it imports), `MainNav`,
  `MobileNav`
- `ContactForm`, `FormContent` and the form's fields
- the Radix-based primitives, and `Toaster`

Every card is a server component.

## Building blocks

- Layout: `Container`, `SiteHeader`, `SiteFooter`, `SectionHeading`.
- Carousels: `RowCarousel` is the shell for `GenreCarousel`, `TopGenresCarousel`,
  `TrendingCarousel`, `NewReleasesCarousel` and `MustWatchCarousel`. `HeroCarousel` is separate.
- Cards: `GenreCard`, `TopGenresCard` (the "Top 10 In" card), `TrendingMovieCard`,
  `NewReleaseMovieCard` and `MustWatchMovieCard` render only their contents. Their carousels
  wrap each in `CardWrapper` (the `Link` and `Card`, with the hover border and focus ring) and
  set its padding and `href`. `MovieCard`, the browse grids' card, wraps itself in
  `CardWrapper` (`/movies/<id>`), since no carousel does. `MovieCardPoster` is every movie
  card's poster, and `MovieChip` the Trending and Must-Watch cards' chips. `StarRating` draws
  the stars in `RatingChip` (the Must-Watch rating pill) and `MovieCard`. `RatingChip` isn't a
  `MovieChip`: that sizes every icon inside it to 20/24px, and the pill holds five 14/18px
  stars.
- Backdrops: `PosterMosaic`. `Hero`, `FreeTrialBanner` and `ContactPosterBox` fill it with local
  art from `posterMosaic(rows, columns)`. `Hero` also passes `visible`, which shows only 2×4 of
  its 4×9 below `lg` and 3×6 below `2xl`. The genre cards pass their genre's four posters cast
  to `PosterSrc`: local art in `GenreCard`, TMDB URLs in `TopGenresCard`.
- Lists: `MovieGrid` (paged) and `TopTenMovies` (fixed), laid out by the same literal grid
  classes as `MovieGridSkeleton`.
- Frames and messages: `CatalogBox`, `CatalogRowHeading`, `CatalogRowMessage`, `BrowseMessage`,
  `MovieHeroFrame`.
- Skeletons: `CatalogRowSkeleton` (the shared row frame) and its wrappers
  `TopGenresRowSkeleton`, `TrendingRowSkeleton`, `NewReleasesRowSkeleton` and
  `MustWatchRowSkeleton`, then `MovieGridSkeleton`, `MovieBrowserFallback` and
  `MovieDetailHeroSkeleton`.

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
- **One folder per row.** `TopGenresRow`, `TrendingRow`, `NewReleasesRow` and `MustWatchRow`
  each load, map and render their own error and empty states. Each row's carousel, card and
  skeleton sit beside it in `main-catalog/<row>-catalog/`. The generic `MovieRow` that served
  the last two is deleted.
- **Bound Server Action.** The server parent binds the list's arguments
  (`loadMoreMovies.bind(null, filters)`). `MovieGrid` only knows `loadMoreAction(cursor)`, so one
  grid serves every list.
- **URL as state.** Filters live in the query string. `CatalogToolbar` pushes them,
  `useOptimistic` shows the press at once, and a keyed `<Suspense>` remounts the grid.
- **Embla as an external store.** Carousel state is read with `useSyncExternalStore` instead
  of being copied into React state from effects.
- **Container queries.** Cards are `@container`, so chips compact by card width, not
  viewport width.
- **Caller-set CSS variables.** `PosterMosaic` reads `--mosaic-gap`, which the caller sets once.
- **Pseudo-element hit areas.** `before:` and `after:` insets enlarge tap targets without
  moving the layout.
- **`box-content` container.** `Container` keeps 1596px of content with the gutters outside
  it, so the desktop gutter falls out of centring.

## Where things live

Being reorganised. Settled so far:
- Every page except home is in the route group `src/app/(pages)/`, which URLs don't include.
  Home stays at `src/app/page.tsx` beside the root layout and `globals.css`. Server Actions sit
  in their feature folder's `actions.ts`: the browse grids' in `src/features/browse-movies/`,
  the contact form's in `src/features/contact-form/`.
- Local data and the site config are in `src/data/` (`siteConfig` in `site-config.ts`).
  `src/config/` is gone.
- A type that other modules import goes in `src/types/`, in a file named after its module
  (`NavLink` and `FooterColumn` in `site-config.ts`) or after the feature it serves
  (`TrendingMovie`, `NewRelease`, `MustWatch` and `MovieHero`, the shapes the mappers in
  `src/lib/to-movies.ts` return, in `convert-movie.ts`, which was `movie-carousel.ts`). A type
  used only in its own file stays there and isn't exported (`SocialLink`). A feature folder keeps its own types in its `types.ts` (`MovieFilters` and
  `MoviesPage` in `src/features/browse-movies/`). `Genre` and the API response types still sit
  beside their code because the refactor hasn't reached them.
- The API layer is in `src/api/`, moved from `src/lib/api/`: the Axios instance `api`
  (`client.ts`), the data functions (`getTopInGenres` and the other carousel calls in
  `carousel.ts`; `getMovies`, `getMovie` and the other movie calls in `movies.ts`), the
  response type aliases (`types.ts`) and the generated `schema.d.ts`. The carousel `to*`
  mappers stay in `src/lib/`; the browse grids' are in their feature folder.
- `src/components/shared/` holds `Container`, `CardWrapper` and `SectionHeading` at its root,
  the header (`SiteHeader`, `MainNav`, and `MobileMenu`, the phone menu's drawer, with its
  `MobileNav` links) in `header/`, the footer (`SiteFooter`, `FooterLinkColumn`,
  `CopyrightYear`) in `footer/`, `RowCarousel` and `CarouselProgress` in `row-carousel/`,
  `GenreCarousel` and `GenreCard` in `genre-carousel/`, and the shadcn primitives in `ui/`,
  where `components.json` points the CLI. They came from
  `src/components/layout/`, `src/components/ui/`, `src/components/carousel/` and
  `src/components/genres/`. `CardWrapper` is the link and card the old `GenreCard` drew itself.
- Components that belong to one page are grouped by page in `src/components/pages/`: `home/`,
  `movies/`, `subscriptions/` and `support/` (`ContactSection`, `ContactPosterBox`). Components
  several pages use are in `shared/`, and the icons in `icons/`. The page folders were
  `src/components/home/`, `movies/`, `subscriptions/` and `support/contact/`, whose form is now
  in `src/features/contact-form/`.
- "Popular Top 10 In Genres" has its own folder,
  `src/components/pages/movies/main-catalog/top-genres-catalog/`: `TopGenresRow`,
  `TopGenresRowSkeleton` (both from `src/components/movies/catalog/`), and the "Top 10 In"
  carousel and card only that row uses (`TopGenresCarousel`, `TopGenresCard`).
  `genre-variants.ts` is gone: its values are literal classes in the two genre carousels, their
  cards and `TopGenresRowSkeleton`.
- "Trending Now" has its own folder too,
  `src/components/pages/movies/main-catalog/trending-catalog/`: `TrendingRow`,
  `TrendingRowSkeleton` (both from `src/components/movies/catalog/`), `TrendingMovieCard` (from
  `src/components/movies/movie-card/`) and the new `TrendingCarousel`, which wraps each card in
  `CardWrapper` as `TopGenresCarousel` does. The row no longer goes through `MovieRow`, and its
  values are literal classes in the carousel, the card and `TrendingRowSkeleton`.
  `MovieCardPoster` and `MovieChip` moved from `src/components/movies/movie-card/` to
  `main-catalog/`, and the other movie cards, `MovieCard` included, import them from there.
- "New Releases" has its own folder too,
  `src/components/pages/movies/main-catalog/new-releases-catalog/`: `NewReleasesRow`,
  `NewReleasesRowSkeleton` (both from `src/components/movies/catalog/`), `NewReleaseMovieCard`
  and `ReleaseDateChip` (from `src/components/movies/movie-card/`), and the new
  `NewReleasesCarousel`, which wraps each card in `CardWrapper` as `TrendingCarousel` does, so
  the cards link to `/movies/<id>` again. The row no longer goes through `MovieRow`, and its
  values are literal classes in the carousel, the card and `NewReleasesRowSkeleton`.
- "Must - Watch Movies" has its own folder too,
  `src/components/pages/movies/main-catalog/must-watch-catalog/`: `MustWatchRow`,
  `MustWatchRowSkeleton` (both from `src/components/movies/catalog/`), `MustWatchMovieCard`
  and `RatingChip` (from `src/components/movies/movie-card/`), and the new `MustWatchCarousel`,
  which wraps each card in `CardWrapper`, so the cards link to `/movies/<id>` again. The
  heading's id is now `must-watch` (it was `movies-must-watch-heading`), matching the footer's
  `/movies#must-watch` link. `StarRating`, which `RatingChip` and `MovieCard` both use, moved
  from `src/components/movies/movie-card/` to `src/components/shared/`. With the last row out,
  `MovieRow` and `MovieRowSkeleton` are deleted, and so are the
  `src/components/pages/movies/catalog/` and `movie-card/` folders. The row's values are
  literal classes in the carousel, the card and `MustWatchRowSkeleton`.
- `MainCatalog` (in `movies-catalog.tsx`; it was `MoviesCatalog`), `GenresRow`,
  `CatalogRowHeading` and `CatalogRowMessage` are in `src/components/pages/movies/main-catalog/`,
  and `CatalogBox`, which the browse pages also use, is in `src/components/shared/`. All five
  came from `src/components/movies/catalog/`, and `CatalogBox`'s `pillClassName` is now the
  `.catalog-box-label` class in `globals.css`.
- `src/components/pages/home/` holds `Hero` and `CategoriesSection` at its root; the only
  other home section, `DevicesSection`, is still in `devices/` with `DeviceCard`.
  `CategoriesSection` came from `src/components/home/categories/`.
- `PosterMosaic` is in `src/components/shared/`, `poster()` and `posterMosaic()` in
  `src/lib/poster-mosaic.ts`, and `PosterSrc` in `src/types/poster-mosaic.ts`. They came from
  `src/components/home/hero/` and `src/data/posters.ts`, where `heroPosterRows` is now
  `posterMosaic(4, 9)`. `HeroPlayGraphic` came from `src/components/icons/abstract-design.tsx`.
  The newer `mosaicRevealAt()` and `MosaicReveal` sit in the same lib and types files.
- `findGenre` is in `src/lib/find-genre.ts`, split out of `src/data/genres.ts`, which keeps
  `genres` and `Genre`.
- `src/lib/to-movies.ts` holds `toGenreTopCards` (it was `toGenreCards`, in
  `src/lib/top-genres.ts`), `toTrendingMovies` (from `src/lib/trending-movies.ts`),
  `toNewReleases` (from `src/lib/new-releases.ts`) and `toMustWatch` (from
  `src/lib/must-watch.ts`), and `toMovieHero` (from `src/lib/movie-detail.ts`). Their shapes,
  `TrendingMovie`, `NewRelease`, `MustWatch` and `MovieHero`, are in
  `src/types/convert-movie.ts` (the card shapes were in `src/types/movie-carousel.ts`). Both
  files split the carousel code from the movie page's with a banner comment. The placeholder
  `trendingViews` moved in from `src/data/trending-views.ts`, unexported. The browse grids'
  mappers are in a file of the same name in their feature,
  `src/features/browse-movies/lib/to-movies.ts` (below).
- The movie page's hero is in `src/components/pages/movies/detail/hero/`: `MovieDetailHero`,
  `MovieDetailHeroSkeleton`, `MovieHeroFrame` and `MovieActions`, moved from `detail/`.
  `parseMovieId` is still in `src/lib/movie-route.ts`.
- `Device` is in `src/types/devices.ts`, split out of `src/data/devices.ts`, which keeps
  `devices`.
- `featuredMovies` is in `src/data/movies-hero.ts` and its type, `HeroMovie`, in
  `src/types/movies-hero.ts`. Both came from `src/data/movies.ts`, where the type was `Movie`
  and had a `slug`.
- `FaqSection` and `FaqAccordion` are in `src/components/shared/faq/`, moved from
  `src/components/home/faq/`. `FaqItem` is in `src/types/faq.ts`, split out of
  `src/data/faq.ts`, which keeps `faq`. `FAQ_DIVIDER` is now the `.faq-divider` class in
  `globals.css`.
- `PlansSection` and `PlanCard` are in `src/components/shared/plans/`, moved from
  `src/components/home/plans/`. `Plan`, `PlanId` and `BillingPeriod` are in
  `src/types/plans.ts`, and `formatPrice` is in `src/lib/format-price.ts`, both split out of
  `src/data/plans.ts`, which keeps `plans` and `billingPeriods`.
- `FreeTrialBanner` is in `src/components/shared/`, moved from
  `src/components/home/free-trial/`.
- `PlanComparisonSection`, `PlanComparisonTable`, `PlanComparisonTabs` and `PlanFeatureList`
  are at the root of `src/components/pages/subscriptions/`, moved from
  `src/components/subscriptions/comparison/`. The table's `headCellClassName` and
  `bodyCellClassName` are now the `.subscription-cell-header` and `.subscription-cell-body`
  classes in `globals.css`.
- `src/features/contact-form/` holds the Support page's form, with its own Server Action,
  schema, types and data rather than spreading them over `src/app/`, `src/lib/`, `src/types/`
  and `src/data/`: `actions.ts` (`sendSupportMessage`), `schemas.ts` (`supportMessageSchema`
  and its types), `types.ts` (`ContactFormControl`, `Country`), `data.ts` (`COUNTRY_CODES`,
  `DEFAULT_COUNTRY`, `countries`) and `components/`. `ContactForm` holds the form state and
  renders `FormContent`, its markup. `PhoneSelect`, split out of `PhoneField`, is the country
  picker and holds `findCountry`. It came from `src/components/support/contact/`,
  `src/app/support/actions.ts`, `src/lib/support-message.ts` and `src/data/countries.ts`.
- `src/features/browse-movies/` holds the "All Movies", genre and top-ten grids the same way:
  - `actions.ts`: `loadMoreMovies` and `loadMoreGenreMovies`, which sat beside their routes.
  - `types.ts`: `MovieFilters`, `MovieSort` and `MovieRating` with their constants
    (`MOVIE_SORTS`, `MOVIE_RATINGS`, `DEFAULT_MOVIE_SORT`), `CatalogMovie`, `MoviesPage`,
    `RankedMovie` and `ToolbarProps`.
  - `lib/movie-filters.ts`: `parseMovieFilters`, `movieFiltersToSearch` (it was
    `movieFiltersSearch`) and `isMovieFilters`.
  - `lib/to-movies.ts`: `toCatalogMovies`, `toMoviesPage` and `toTopTenMovies`.
  - `components/`: `GenreMovies`, `TopTenMovies`, `MovieGrid`, `MovieGridSkeleton`,
    `BrowseMessage` and `MovieCard` (it was `CatalogMovieCard`). The "All Movies" pieces,
    `AllMovies`, `MovieBrowser` and `MovieBrowserFallback`, are in `all-movies/`, and
    `CatalogToolbar` is in `all-movies/toolbar/` with `Sorting` and `Rating`, split out of it.

  They came from `src/components/pages/movies/browse/`, `src/lib/movie-filters.ts`,
  `src/lib/catalog-movies.ts`, `src/lib/top-ten-movies.ts` and the routes' `actions.ts`.
  `browse-variants.ts` and `movie-variants.ts` are deleted. Their values are literal classes,
  `movieSortLabels` moved into `Sorting`, and `movieSortHints`' one hint is inline in
  `CatalogToolbar`. The top-10 route is now `/movies/genres/[slug]/top-ten` and its cache tag
  `genre-top-ten`, and the API endpoint is now `/movies/:id/genre/top-ten` (it was `top-10`).

Until this section is complete, the old paths above map old locations to new ones.
