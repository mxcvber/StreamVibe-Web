import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Fragment, Suspense } from "react"
import { Container } from "@/components/shared/container"
import { GenreMovies } from "@/features/browse-movies/components/genre-movies"
import { MovieGridSkeleton } from "@/features/browse-movies/components/movie-grid-skeleton"
import { CatalogBox } from "@/components/shared/catalog-box"
import { genres } from "@/data/genres"
import { findGenre } from "@/lib/find-genre"

export function generateStaticParams() {
  return genres.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/movies/genres/[slug]">): Promise<Metadata> {
  const genre = findGenre((await params).slug)
  return genre ? { title: `${genre.name} Movies` } : {}
}

export default async function GenrePage({ params }: PageProps<"/movies/genres/[slug]">) {
  const genre = findGenre((await params).slug)
  if (!genre) notFound()

  return (
    <Fragment>
      <h1 className="sr-only">{genre.name} movies</h1>

      <section className="pt-35.5 lg:pt-49.5 2xl:pt-55">
        <h2 className="sr-only">Browse {genre.name} movies</h2>

        <Container>
          <CatalogBox label={genre.name}>
            <Suspense fallback={<MovieGridSkeleton />}>
              <GenreMovies genre={genre} />
            </Suspense>
          </CatalogBox>
        </Container>
      </section>
    </Fragment>
  )
}
