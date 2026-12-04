export const MOVIE_SORTS = ["popular", "top-rated", "newest", "upcoming"] as const

export const DEFAULT_MOVIE_SORT: MovieSort = "popular"

/** The widest grid row, these cards load eagerly, as the LCP is among them. */
export const EAGER_CARD_COUNT = 5

export const MOVIE_RATINGS = [1, 2, 3, 4, 5] as const

export type MovieSort = (typeof MOVIE_SORTS)[number]

export type MovieRating = (typeof MOVIE_RATINGS)[number]

export type MovieFilters = {
  sort: MovieSort

  /** Null shows every rating. */
  rating: MovieRating | null
}

/** What a catalog grid card ("All Movies", a genre's page, its top 10) renders. */
export type CatalogMovie = {
  id: number
  title: string
  posterUrl: string
  stars: number
}

/** One page of a catalog grid, as `MovieGrid` renders and appends it. */
export type MoviesPage = {
  movies: CatalogMovie[]
  nextCursor: number | null
}

/** A top-10 grid card: a catalog card with its place in the list. */
export type RankedMovie = CatalogMovie & {
  /** 1 for the most popular. */
  rank: number
}

export interface ToolbarProps {
  apply: (next: MovieFilters) => void
  shown: MovieFilters
  disabled?: boolean
}
