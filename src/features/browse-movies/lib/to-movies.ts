import type { MovieList, MovieListItem, TopTenMovie } from "@/api/types"
import type { CatalogMovie, MoviesPage, RankedMovie } from "@/features/browse-movies/types"
import { tmdbPosterUrl } from "@/lib/tmdb-image"

export function toCatalogMovies(
  items: Pick<MovieListItem, "id" | "title" | "posterPath" | "voteAverage">[],
): CatalogMovie[] {
  return items.map(({ id, title, posterPath, voteAverage }) => ({
    id,
    title,
    posterUrl: tmdbPosterUrl(posterPath, "w780"),
    stars: Math.round(voteAverage) / 2,
  }))
}

export function toMoviesPage({ items, nextCursor }: MovieList): MoviesPage {
  return { movies: toCatalogMovies(items), nextCursor }
}

export function toTopTenMovies(items: TopTenMovie[]): RankedMovie[] {
  return toCatalogMovies(items).map((movie, index) => ({ ...movie, rank: index + 1 }))
}
