import { Suspense } from "react"
import type { Metadata } from "next"
import { connection } from "next/server"
import { getMovie } from "@/api/movies"
import { MovieDetailContent } from "@/components/pages/movies/detail/movie-detail-content"
import { MovieDetailSkeleton } from "@/components/pages/movies/detail/movie-detail-skeleton"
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
    <Suspense fallback={<MovieDetailSkeleton />}>
      <MovieDetailContent params={params} />
    </Suspense>
  )
}
