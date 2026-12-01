import { connection } from "next/server"
import { BrowseMessage } from "@/features/browse-movies/components/browse-message"
import { MovieGrid } from "@/features/browse-movies/components/movie-grid"
import { getMovies } from "@/api/movies"
import { DEFAULT_MOVIE_SORT, type MovieFilters, type MoviesPage } from "@/features/browse-movies/types"
import { toMoviesPage } from "@/features/browse-movies/lib/to-movies"
import { loadMoreMovies } from "../../actions"

interface AllMoviesProps {
  filters: MovieFilters
}

export async function AllMovies({ filters }: AllMoviesProps) {
  await connection()
  let page: MoviesPage

  try {
    page = toMoviesPage(await getMovies(filters))
  } catch (error) {
    console.error("Failed to load the movie catalog", error)
    return <BrowseMessage>We couldn&apos;t load the movies right now. Please try again later.</BrowseMessage>
  }

  if (page.movies.length === 0) {
    const filtered = filters.rating !== null || filters.sort !== DEFAULT_MOVIE_SORT

    return (
      <BrowseMessage>{filtered ? "No movies match these filters." : "There are no movies to show yet."}</BrowseMessage>
    )
  }

  return <MovieGrid initialPage={page} loadMoreAction={loadMoreMovies.bind(null, filters)} />
}
