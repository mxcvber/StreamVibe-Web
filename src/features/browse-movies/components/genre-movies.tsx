import type { Genre } from "@/data/genres"
import type { MoviesPage } from "../types"
import { connection } from "next/server"
import { BrowseMessage } from "@/features/browse-movies/components/browse-message"
import { MovieGrid } from "@/features/browse-movies/components/movie-grid"
import { getGenreMovies } from "@/api/movies"
import { toMoviesPage } from "../lib/to-movies"
import { loadMoreGenreMovies } from "../actions"

interface GenreMoviesProps {
  genre: Genre
}

export async function GenreMovies({ genre }: GenreMoviesProps) {
  await connection()
  let page: MoviesPage

  try {
    page = toMoviesPage(await getGenreMovies(genre.id))
  } catch (error) {
    console.error(`Failed to load the ${genre.name} movies`, error)
    return <BrowseMessage>We couldn&apos;t load the movies right now. Please try again later.</BrowseMessage>
  }

  if (page.movies.length === 0) {
    return <BrowseMessage>There are no {genre.name} movies to show yet.</BrowseMessage>
  }

  return <MovieGrid initialPage={page} loadMoreAction={loadMoreGenreMovies.bind(null, genre.id)} />
}
