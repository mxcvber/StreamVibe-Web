import { Suspense } from "react"
import type { Metadata } from "next"
import { connection } from "next/server"
import { getMovie } from "@/api/movies"
import { MovieDetailHeroSkeleton } from "@/components/pages/movies/detail/hero/movie-detail-hero-skeleton"
import { MovieDetailContent } from "@/components/pages/movies/detail/movie-detail-content"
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
      <MovieDetailContent params={params} />
    </Suspense>
  )
}
