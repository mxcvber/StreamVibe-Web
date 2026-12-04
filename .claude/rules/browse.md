---
paths:
  - src/features/browse-movies/**
  - src/app/**/movies/all/**
  - src/app/**/movies/genres/**
---

# Browse grids

"All Movies", a genre's page and a genre's top ten, all in `src/features/browse-movies/`.

- Paging from the browser goes through a Server Action that calls the cached data function and
  returns UI-shaped data (`loadMoreMovies`, `loadMoreGenreMovies`, both in the feature's
  `actions.ts`). The browser never gets `API_URL`. Anyone can POST to an action, so it validates
  its arguments: known filters or a known genre id, and a positive safe-integer cursor.
- `getMovies` and `getGenreMovies` return the whole `MovieList`, not its `items`: the grid needs
  `nextCursor`.
- Paginated grids go through `MovieGrid`. The server parent passes the first page and the action
  bound to the list's arguments as `loadMoreAction` (`loadMoreGenreMovies.bind(null, genre.id)`),
  so a new list needs no new grid.
- A fixed list (a genre's top ten) skips `MovieGrid`: `TopTenMovies` renders `MovieCard`s in the
  same grid classes itself, with no client JavaScript.
- `MovieCard` is every grid's card. It wraps itself in `CardWrapper`, linking to `/movies/<id>`,
  since no carousel wraps it.
- The first `EAGER_CARD_COUNT` (5, the widest row) cards of `MovieGrid` and `TopTenMovies` pass
  `eager`, since one of them is the LCP. Not `preload` or `fetchPriority`: which card is the LCP
  depends on the column count. Appended pages stay lazy.
- In `MovieGrid`, state set after an `await` needs its own `startTransition`. Appended pages are
  de-duplicated by id, since a cache refresh can move a movie across a page boundary. A failed
  page keeps the loaded cards and turns the button into a retry.
- On "All Movies" the grid's `<Suspense>` is keyed by `movieFiltersToSearch(filters)`, so a
  filter change shows the skeleton and restarts at page one. `CatalogToolbar` holds the filters
  in `useOptimistic`, so a press shows at once, and its `apply` pushes them into the URL with
  `scroll: false` (Back undoes them, links can be shared). `Sorting` and `Rating` render the two
  toggle groups from `ToolbarProps` (`apply`, `shown`, `disabled`); below `sm`, `Sorting`'s
  four toggles are an even 2×2 grid, since one row overflows narrow phones. Pressing the active
  sort does nothing; pressing the active rating clears it.
- `MOVIE_SORTS` mirrors the API's `../api/src/modules/movies/utils/movie-sort.ts`. `newest` is
  released movies, latest first; `upcoming` is unreleased ones, soonest first, and only it
  shows `CatalogToolbar`'s hint. A `rating` of N matches cards showing N − 0.5 or N stars, and
  1 also matches 0; the rating toggles' `aria-label`s read it that way.
- When "All Movies" comes back empty, `AllMovies` counts a non-default sort as a filter ("No
  movies match these filters."): Upcoming narrows the list as a rating does, and is often empty
  with one.
- `lib/movie-filters.ts` and `types.ts` (which holds `MOVIE_SORTS`, `MOVIE_RATINGS` and
  `DEFAULT_MOVIE_SORT` beside the types) are imported by the client toolbar, so neither is
  `server-only`. `movieFiltersToSearch` leaves out the defaults, so the unfiltered page stays
  `/movies/all`.
