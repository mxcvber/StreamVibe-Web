import { notFound } from "next/navigation"
import { connection } from "next/server"
import { getMovie } from "@/api/movies"
import { MovieDetailHero } from "@/components/pages/movies/detail/hero/movie-detail-hero"
import { MovieDetailHeroFrame } from "@/components/pages/movies/detail/hero/movie-detail-hero-frame"
import { parseMovieId } from "@/lib/movie-route"
import { toMovieHero } from "@/lib/to-movies"
import type { MovieHero } from "@/types/convert-movie"

interface MovieDetailContentProps {
  params: PageProps<"/movies/[id]">["params"]
}

export async function MovieDetailContent({ params }: MovieDetailContentProps) {
  const { id: param } = await params
  const id = parseMovieId(param)
  if (id === null) notFound()

  await connection()
  let movieHero: MovieHero | null

  try {
    const movie = await getMovie(id)
    movieHero = movie && toMovieHero(movie)
  } catch (error) {
    console.error(`Failed to load movie ${id}`, error)

    return (
      <MovieDetailHeroFrame className="justify-center">
        <p className="text-center text-14 text-grey-60 lg:text-16 2xl:text-18">
          We couldn&apos;t load this movie right now. Please try again later.
        </p>
      </MovieDetailHeroFrame>
    )
  }

  if (!movieHero) notFound()

  return <MovieDetailHero movieHero={movieHero} />
}
