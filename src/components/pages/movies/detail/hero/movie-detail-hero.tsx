import type { MovieHero } from "@/types/convert-movie"
import Image from "next/image"
import { notFound } from "next/navigation"
import { connection } from "next/server"
import { MovieActions } from "@/components/pages/movies/detail/hero/movie-actions"
import { MovieHeroFrame } from "@/components/pages/movies/detail/hero/movie-hero-frame"
import { getMovie } from "@/api/movies"
import { parseMovieId } from "@/lib/movie-route"
import { toMovieHero } from "@/lib/to-movies"

interface MovieDetailHeroProps {
  params: PageProps<"/movies/[id]">["params"]
}

export async function MovieDetailHero({ params }: MovieDetailHeroProps) {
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
      <MovieHeroFrame className="justify-center">
        <p className="text-center text-14 text-grey-60 lg:text-16 2xl:text-18">
          We couldn&apos;t load this movie right now. Please try again later.
        </p>
      </MovieHeroFrame>
    )
  }

  if (!movieHero) notFound()

  return (
    <MovieHeroFrame>
      <Image
        src={movieHero.imageUrl}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1756px) 1596px, (min-width: 1024px) calc(100vw - 160px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 32px)"
        className="object-cover"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background to-background/0" />

      <div className="relative flex w-full flex-col items-center gap-5 lg:gap-6 2xl:gap-7.5">
        <div className="flex flex-col items-center gap-0.5 text-center lg:max-w-250 2xl:max-w-298.5 2xl:gap-1">
          <h1 className="text-24 font-bold lg:text-30 2xl:text-38">{movieHero.title}</h1>

          {movieHero.overview && (
            <p className="hidden text-16 text-muted-foreground lg:line-clamp-2 2xl:text-18">{movieHero.overview}</p>
          )}
        </div>

        <MovieActions />
      </div>
    </MovieHeroFrame>
  )
}
