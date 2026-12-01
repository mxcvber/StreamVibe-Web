"use server"

import type { MovieFilters, MoviesPage } from "@/features/browse-movies/types"
import { genres } from "@/data/genres"
import { getGenreMovies, getMovies } from "@/api/movies"
import { toMoviesPage } from "@/features/browse-movies/lib/to-movies"
import { isMovieFilters } from "./lib/movie-filters"

/**
 * Anyone can POST to an action, so the arguments are checked here rather than
 * trusted: the id must be one of the known genres, not just any integer.
 * Errors are thrown for the grid to catch and show inline.
 */

export async function loadMoreGenreMovies(genreId: number, cursor: number): Promise<MoviesPage> {
  if (!genres.some((genre) => genre.id === genreId)) {
    throw new Error(`Invalid genre id: ${genreId}`)
  }

  if (!Number.isSafeInteger(cursor) || cursor < 1) {
    throw new Error(`Invalid movies cursor: ${cursor}`)
  }

  return toMoviesPage(await getGenreMovies(genreId, cursor))
}

export async function loadMoreMovies(filters: MovieFilters, cursor: number): Promise<MoviesPage> {
  if (!isMovieFilters(filters)) {
    throw new Error("Invalid movie filters")
  }

  if (!Number.isSafeInteger(cursor) || cursor < 1) {
    throw new Error(`Invalid movies cursor: ${cursor}`)
  }

  return toMoviesPage(await getMovies({ sort: filters.sort, rating: filters.rating, cursor }))
}
