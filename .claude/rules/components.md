---
paths:
  - src/components/**
  - src/features/**/components/**
---

# Components

## Class strings

- Components write their classes as literals in the markup. No component has a `*-variants.ts`
  file: `cva` variants exist only in the shadcn primitives (`ui-primitives.md`).
- A small per-variant map stays in the component that uses it, keyed with the variant type via
  `satisfies Record<Variant, …>` (`movieSortLabels` in `Sorting`).
- Values several files share are repeated as literals, and the rule that names them lists the
  copies to change together (the skeletons below).
- A class set several components apply goes in `globals.css`' `@layer components`
  (`styling.md`).

## Server and client

- Components are server components unless they need state, effects or browser APIs. Shared
  pieces that a client component renders (`MovieCard`, with `CardWrapper`, `MovieCardPoster`
  and `StarRating`, inside `MovieGrid`) have no `'use client'` and no state, so server
  components (`TopTenMovies`) use them too.
- Function props are fine on a server component that calls them itself. Never pass them on to
  a client component: only rendered output crosses the boundary.

## Skeletons

- Compose loading states from `Skeleton`. Keep the real heading and mark the placeholders
  `aria-hidden`.
- Build each placeholder like the card it replaces (padding, media ratio, line heights) rather
  than one aspect ratio, since only the media scales with the card.
- `TopGenresRowSkeleton`, `TrendingRowSkeleton`, `NewReleasesRowSkeleton` and
  `MustWatchRowSkeleton` are thin wrappers around `CatalogRowSkeleton` (`main-catalog/`), which
  draws `RowCarousel`'s frame: the heading, the prev · dots · next box from `lg` (its real
  frame, with grey shapes for the buttons and dots), the track and the mobile progress track.
  Each wrapper passes its title, placeholder count, track margin, slide classes and one `card`.
- The heading row and the controls box are `globals.css`' `.row-carousel-header` and
  `.row-carousel-controls`, which `RowCarousel` uses too. `CatalogRowSkeleton` still repeats as
  literals the `icon` button's size (44px, 56px on `2xl`), `CarouselDots`' width and
  `CarouselProgress`'s track size, and its `-ml-4` / `pl-4` defaults copy `CarouselContent` and
  `CarouselItem`. Each wrapper copies its own row.
  `TopGenresRowSkeleton`: `TopGenresCarousel`'s slide widths and card padding, and
  `TopGenresCard`'s mosaic ratios and footer heights (the 25/32px badge, a 2/4px gap and the
  title's 24/30px line). `TrendingRowSkeleton`: `TrendingCarousel`'s track margin, slide widths
  and card box (below), `TrendingMovieCard`'s poster ratios and radius, and `MovieChip`'s
  height (28px, 36px on `2xl`). `NewReleasesRowSkeleton`: `NewReleasesCarousel`'s track margin,
  slide widths and card box (plus `items-center 2xl:items-stretch`), `NewReleaseMovieCard`'s
  poster ratios and radius, and `ReleaseDateChip`'s height (30px, 36px on `2xl`).
  `MustWatchRowSkeleton`: `MustWatchCarousel`'s track margin, slide widths and card box,
  `MustWatchMovieCard`'s poster ratios and radius, and the heights of its runtime `MovieChip`
  (32px, 36px on `2xl`) and `RatingChip` (30px, 33px on `2xl`). Change them together.
- The movie card box (padding less the 1px border, gap and radius) is
  `gap-3 rounded-md p-2.75 lg:gap-4 lg:p-3.75 2xl:gap-5 2xl:rounded-lg 2xl:p-4.75` in eight
  places: `TrendingCarousel`, `NewReleasesCarousel`, `MustWatchCarousel` and `MovieCard`, and
  their skeletons `TrendingRowSkeleton`, `NewReleasesRowSkeleton`, `MustWatchRowSkeleton` and
  `MovieGridSkeleton`.
- `MovieGridSkeleton` copies `MovieGrid`'s grid classes (`TopTenMovies` repeats them too), the
  card box, `MovieCard`'s `aspect-2/3` poster and radius, the title's line (21px, 24px on
  `lg`, 27px on `2xl`) and `StarRating`'s width (five 14px stars 1px apart, 18px stars 2px
  apart on `2xl`). Its ten placeholders are two desktop rows and exactly a top-ten list; the
  rank badge sits over the poster, so it needs none. `MovieBrowser` and `MovieBrowserFallback`
  share `flex flex-col gap-6 lg:gap-10 2xl:gap-12.5`. Change them together.
- `MovieDetailFrame` is shared by `MovieDetailHero`, `MovieDetailContent`'s error message
  and `MovieDetailHeroSkeleton`, so the frame never shifts. The skeleton copies the hero's
  copy block (gaps and `max-w-*`), the title's line (36px, 45px on `lg`, 57px on `2xl`), the
  tagline's line from `lg` (24px, 27px on `2xl`) and `MovieActions`' row: Play Now
  (52px, 56px on `2xl`) and the `icon-lg` square (48px, 56px on `2xl`). Change them together.
- `MovieDetailSkeleton` fills `MovieDetailBody`, the grid the loaded page uses, with
  `MovieDescriptionSkeleton`, `MovieInfoSkeleton` and `MovieCastCrewSkeleton`. Each box is
  `.movie-detail-box` and keeps its real heading. `MovieDescriptionSkeleton` copies the box's
  gaps and the overview's line (21px, 24px on `lg`, 27px on `2xl`): five lines, three from
  `lg`. `MovieInfoSkeleton` reuses `InfoItem` for all eight items and copies the list's gaps,
  the value line (24px, 30px on `2xl`), `InfoChips`' height (33px, 43px on `2xl`), the ratings
  grid and `RatingCard`'s height (68px, 77px on `lg`, 96px on `2xl`).
  `MovieCastCrewSkeleton` copies `PeopleCarousel`'s gaps and header (the `icon-round` buttons,
  44px and 52px on `2xl`), `MovieCastCrew`'s slide classes, `PersonCard`'s photo ratios and
  radius, and the caption's line (18px, 21px from `lg`). Change them together.

## Accessibility

- Decorative images get `alt=''`, and so does a poster whose card title already names the link.
- `PersonCard`'s photo takes the person's name as `alt`, since no visible text names the link
  (the caption is the character or the jobs). Without a photo, an `sr-only` name does. The
  tooltip only repeats the name.
- Chips and ratings read out through `sr-only` text ("Runtime: 1h 30min", "Rated 4.5 out of
  5"). `StarRating` is `aria-hidden`; the chip reads the value instead.
- A live region that changes in place is always rendered (`aria-live`, as `MovieGrid`'s retry
  message), so a change is announced. `FieldError` mounts on error instead: its `role='alert'`
  is announced on insertion.
- Pages without a visible title have an `sr-only` `h1`.
- A section that shares its page with other sections points `aria-labelledby` at its
  heading's `id` (a `HEADING_ID` constant, which `SectionHeading` takes as `titleId`), so it's
  a named region landmark. A section whose only content is a named carousel leaves the name to
  it (`CategoriesSection`, `MoviesHero`). A page's only section needs no name, since `main`
  already marks it (`/movies/all`, the genre and top-ten pages).
- `FaqAccordion` keeps its one `AccordionContent` outside the trigger. From `lg` the item is a
  grid that the `h3` and the button join as subgrids, so the button's box also covers the
  answer, which has `pointer-events-none` so clicks reach the button. Don't move the answer
  back into the `<button>`: that puts `div`s inside it and adds the answer to its accessible
  name.

## Images

- Above-the-fold images take `loading='eager'` (the home `Hero`, `ContactPosterBox`). A page's
  LCP image also takes `fetchPriority='high'` (`HeroSlide`'s first slide, `MovieDetailHero`).
  `MovieCardPoster` takes `eager` for the same purpose. Don't use `priority` (deprecated in
  Next 16) or `preload`.
- An image hidden with `display: none` still downloads if it's eager, but not if it's lazy. So
  `PosterMosaic` loads every tile its `visible` prop hides at the base breakpoint lazily,
  whatever `loading` says, and the hero's `loading='eager'` reaches only the 2×4 tiles shown at
  every width.
- The hero mosaic's `sizes` is its tile width at each step: `161px` is four columns in the
  672px `min-w-2xl` box ((672 − 30) / 4), then `25vw`, `17vw` and `11vw` for 4, 6 and 9
  columns. Change it whenever the box, the gap or `visible` changes.
- `FreeTrialBanner`'s `sizes` is `160px` at every width: one of nine columns in its fixed
  1596px `min-w-desktop` box ((1596 − 8 × 20) / 9). The 500px height makes the tiles 2:3 like
  the posters. A taller banner crops the posters' sides; `sizes` is then the tile height × 2/3.
- `ContactPosterBox`'s `sizes` is its tile width at each step: four columns and three 20px gaps
  in the mosaic's fixed width (300px, then 600 from `sm`, 340 from `lg`, 440 from `xl` and 600
  from `2xl`), so 60, 135, 70, 95 and 135px. Change it when a width or the gap changes.
- `HeroSlide`'s and `MovieDetailHero`'s `sizes` (the same string) are the page container's
  width: `100vw` minus `Container`'s 16, 40 or 80px gutter on each side, and 1596px
  (`max-w-desktop`) from 1756px. Change both when the gutters or the cap change.
- `MovieCard`'s `sizes` is the widest poster in each range of the grid: 236px on a 1920
  desktop, `20vw` from `lg` (276px just under 1536px), `30vw` from `sm` (three columns) and
  `45vw` below. `toCatalogMovies` asks TMDB for `w780`, since 276px at 2× is 552px and `w500`
  falls short.
- `PersonCard`'s `sizes` is the photo's width at each step: a quarter of the box's track below
  `sm`, a sixth below `lg` and an eighth from `lg`, in the full-width box below `xl` and in the
  left column from it. That is 106px at 767, 141px at 1023, 121px at 1279, 99px at 1535 and
  103px on a 1920 desktop. `toMovieDetail` asks TMDB for `h632` (421px wide), since `w185`
  falls short at 2×.
- `quality` must be one of `images.qualities` in `next.config.ts` (50, 75, 100); any other
  value is served at the closest one. `PosterMosaic` types its `quality` prop to that list.
  `FreeTrialBanner` uses 50 by the author's choice; at 75 its posters weigh about a third more.
  `ContactPosterBox` uses 100, also by the author's choice.

## Icons

- The icon components are Figma SVG exports with colours replaced by `currentColor`, except
  `Logo` and `HeroPlayGraphic` (Figma's "Abstract Design"), which keep the design's colours.
  Re-export from Figma rather than editing path data by hand.
- `StarIcon`'s viewBox is the star's 14×14 Figma box, not the 14×13 export, so the star sits
  where the design puts it. Keep it on a re-export: `StarRating`'s half-star clip is measured
  against it (`styling.md`).
- The movie page's info labels are heroicons-outline at stroke 1.5. `CalendarIcon`,
  `StarOutlineIcon` and `SquaresIcon` come from the artboard; `ClockOutlineIcon`, `FlagIcon`,
  `BanknotesIcon`, `TrendingUpIcon`, `GlobeIcon` and `UserIcon` (the missing-photo
  placeholder) from the Icons page. `ClockIcon` and `StarIcon` are the solid ones the cards
  use.
- `BookmarkIcon` (heroicons-outline "bookmark") strokes at 2, not heroicons' 1.5, to match the
  other hero icon buttons, which Figma draws at 2. Keep it on a re-export.
