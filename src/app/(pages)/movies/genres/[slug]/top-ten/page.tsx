import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Fragment, Suspense } from "react"
import { Container } from "@/components/shared/container"
import { MovieGridSkeleton } from "@/features/browse-movies/components/movie-grid-skeleton"
import { TopTenMovies } from "@/features/browse-movies/components/top-ten-movies"
import { CatalogBox } from "@/components/shared/catalog-box"
import { MoviesHero } from "@/components/pages/movies/hero/movies-hero"
import { genres } from "@/data/genres"
import { findGenre } from "@/lib/find-genre"

const GRID_HEADING_ID = "genre-top-ten-heading"

export function generateStaticParams() {
  return genres.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/movies/genres/[slug]/top-ten">): Promise<Metadata> {
  const genre = findGenre((await params).slug)
  return genre ? { title: `Top 10 ${genre.name} Movies` } : {}
}

export default async function GenreTopTenPage({ params }: PageProps<"/movies/genres/[slug]/top-ten">) {
  const genre = findGenre((await params).slug)
  if (!genre) notFound()

  return (
    <Fragment>
      <h1 className="sr-only">Top 10 {genre.name} movies</h1>

      <MoviesHero />

      <section aria-labelledby={GRID_HEADING_ID} className="mt-20 lg:mt-25 2xl:mt-45">
        <h2 id={GRID_HEADING_ID} className="sr-only">
          The 10 most popular {genre.name} movies
        </h2>

        <Container>
          <CatalogBox label={`Top 10 In ${genre.name}`}>
            <Suspense fallback={<MovieGridSkeleton />}>
              <TopTenMovies genre={genre} />
            </Suspense>
          </CatalogBox>
        </Container>
      </section>
    </Fragment>
  )
}
