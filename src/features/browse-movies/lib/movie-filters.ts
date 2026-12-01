import {
  DEFAULT_MOVIE_SORT,
  MOVIE_RATINGS,
  MOVIE_SORTS,
  type MovieFilters,
  type MovieRating,
  type MovieSort,
} from "@/features/browse-movies/types"

type SearchParams = Record<string, string | string[] | undefined>

function isMovieSort(value: unknown): value is MovieSort {
  return MOVIE_SORTS.includes(value as MovieSort)
}

function isMovieRating(value: unknown): value is MovieRating {
  return MOVIE_RATINGS.includes(value as MovieRating)
}

export function parseMovieFilters(params: SearchParams): MovieFilters {
  const sort = params.sort
  const rating = Number(params.rating)

  return {
    sort: isMovieSort(sort) ? sort : DEFAULT_MOVIE_SORT,
    rating: isMovieRating(rating) ? rating : null,
  }
}

export function movieFiltersToSearch({ sort, rating }: MovieFilters) {
  const params = new URLSearchParams()
  if (sort !== DEFAULT_MOVIE_SORT) params.set("sort", sort)
  if (rating !== null) params.set("rating", String(rating))

  const search = params.toString()
  return search ? `?${search}` : ""
}

/** Whether a Server Action argument really is a `MovieFilters`. */
export function isMovieFilters(value: unknown): value is MovieFilters {
  if (typeof value !== "object" || value === null) return false

  const { sort, rating } = value as Record<string, unknown>
  return isMovieSort(sort) && (rating === null || isMovieRating(rating))
}
