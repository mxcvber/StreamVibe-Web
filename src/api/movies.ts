import "server-only"

import type { MovieDetail, MovieList, TopTenMovie } from "@/api/types"
import type { MovieFilters } from "@/features/browse-movies/types"
import { isAxiosError } from "axios"
import { cacheLife, cacheTag } from "next/cache"
import { api } from "@/api/client"

type GetMoviesOptions = MovieFilters & {
  /** The previous page's `nextCursor`; omit it for the first page. */
  cursor?: number
}

//  One page of the whole catalog in `sort` order, optionally narrowed to one
//  star rating, for the "All Movies" grid.
export async function getMovies({ sort, rating, cursor }: GetMoviesOptions): Promise<MovieList> {
  "use cache"
  cacheLife("hours")
  cacheTag("movies")

  const { data } = await api.get<MovieList>("/movies", {
    params: { sort, rating: rating ?? undefined, cursor },
  })
  return data
}

// One page of a genre's released movies, newest first, for its genre page.
export async function getGenreMovies(genreId: number, cursor?: number): Promise<MovieList> {
  "use cache"
  cacheLife("hours")
  cacheTag("genre-movies")

  const { data } = await api.get<MovieList>(`/movies/${genreId}/genre`, {
    params: { cursor },
  })
  return data
}

// A genre's 10 most popular movies, most popular first, for its top-10 page.
export async function getGenreTopTenMovies(genreId: number): Promise<TopTenMovie[]> {
  "use cache"
  cacheLife("hours")
  cacheTag("genre-top-ten")

  const { data } = await api.get<TopTenMovie[]>(`/movies/${genreId}/genre/top-ten`)
  return data
}

// One movie's page data, everything but its reviews.
// Why the try/catch sits inside the cached function rather than in the page?
// A returned null gets cached like any other value, so repeated hits on a bad id don't call the API again.
export async function getMovie(id: number): Promise<MovieDetail | null> {
  "use cache"
  cacheLife("hours")
  cacheTag("movie-detail")

  try {
    const { data } = await api.get<MovieDetail>(`/movies/${id}`)
    return data
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 404) return null
    throw error
  }
}
