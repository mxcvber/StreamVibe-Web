import type { Metadata } from "next"
import { connection } from "next/server"
import { Suspense } from "react"
import { MovieDetailHero } from "@/components/pages/movies/detail/hero/movie-detail-hero"
import { MovieDetailHeroSkeleton } from "@/components/pages/movies/detail/hero/movie-detail-hero-skeleton"
import { getMovie } from "@/api/movies"
import { parseMovieId } from "@/lib/movie-route"

export async function generateMetadata({ params }: PageProps<"/movies/[id]">): Promise<Metadata> {
  const { id: param } = await params
  await connection()

  const id = parseMovieId(param)
  if (id === null) return {}

  try {
    const movie = await getMovie(id)
    return movie ? { title: movie.title } : {}
  } catch {
    return {}
  }
}

export default function MoviePage({ params }: PageProps<"/movies/[id]">) {
  return (
    <Suspense fallback={<MovieDetailHeroSkeleton />}>
      <MovieDetailHero params={params} />
    </Suspense>
  )
}
