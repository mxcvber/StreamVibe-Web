import { connection } from "next/server"
import { getGenreTopTenMovies } from "@/api/movies"
import type { Genre } from "@/data/genres"
import { BrowseMessage } from "@/features/browse-movies/components/browse-message"
import { MovieCard } from "@/features/browse-movies/components/movie-card"
import { toTopTenMovies } from "../lib/to-movies"
import { EAGER_CARD_COUNT, type RankedMovie } from "../types"

interface TopTenMoviesProps {
  genre: Genre
}

export async function TopTenMovies({ genre }: TopTenMoviesProps) {
  await connection()
  let movies: RankedMovie[]

  try {
    movies = toTopTenMovies(await getGenreTopTenMovies(genre.id))
  } catch (error) {
    console.error(`Failed to load the top 10 ${genre.name} movies`, error)
    return <BrowseMessage>We couldn&apos;t load the top movies right now. Please try again later.</BrowseMessage>
  }

  if (movies.length === 0) {
    return <BrowseMessage>There are no {genre.name} movies to show yet.</BrowseMessage>
  }

  return (
    <ol className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 2xl:grid-cols-5 2xl:gap-7.5">
      {movies.map((movie, index) => (
        <li key={movie.id} className="flex flex-col *:flex-1">
          <MovieCard movie={movie} rank={movie.rank} eager={index < EAGER_CARD_COUNT} />
        </li>
      ))}
    </ol>
  )
}
