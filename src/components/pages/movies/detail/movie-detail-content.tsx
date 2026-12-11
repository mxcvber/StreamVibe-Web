import { Fragment } from "react"
import { notFound } from "next/navigation"
import { connection } from "next/server"
import { getMovie } from "@/api/movies"
import { MovieCastCrew } from "@/components/pages/movies/detail/cast-crew/movie-cast-crew"
import { MovieDescription } from "@/components/pages/movies/detail/description/movie-description"
import { MovieDetailHero } from "@/components/pages/movies/detail/hero/movie-detail-hero"
import { MovieInfo } from "@/components/pages/movies/detail/info/movie-info"
import { MovieDetailBody } from "@/components/pages/movies/detail/movie-detail-body"
import { MovieDetailFrame } from "@/components/pages/movies/detail/movie-detail-frame"
import { parseMovieId } from "@/lib/movie-route"
import { toMovieDetail } from "@/lib/to-movies"
import type { MovieDetailView } from "@/types/convert-movie"

interface MovieDetailContentProps {
  params: PageProps<"/movies/[id]">["params"]
}

export async function MovieDetailContent({ params }: MovieDetailContentProps) {
  const { id: param } = await params
  const id = parseMovieId(param)
  if (id === null) notFound()

  await connection()
  let detail: MovieDetailView | null

  try {
    const movie = await getMovie(id)
    detail = movie && toMovieDetail(movie)
  } catch (error) {
    console.error(`Failed to load movie ${id}`, error)

    return (
      <MovieDetailFrame className="justify-center">
        <p className="text-center text-14 text-grey-60 lg:text-16 2xl:text-18">
          We couldn&apos;t load this movie right now. Please try again later.
        </p>
      </MovieDetailFrame>
    )
  }

  if (!detail) notFound()

  return (
    <Fragment>
      <MovieDetailHero movieHero={detail.hero} />

      <MovieDetailBody
        description={<MovieDescription description={detail.description} />}
        info={<MovieInfo info={detail.info} />}
        castCrew={<MovieCastCrew cast={detail.cast} crew={detail.crew} />}
      />
    </Fragment>
  )
}
