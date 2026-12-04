import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Fragment, Suspense } from "react"
import { Container } from "@/components/shared/container"
import { MovieGridSkeleton } from "@/features/browse-movies/components/movie-grid-skeleton"
import { TopTenMovies } from "@/features/browse-movies/components/top-ten-movies"
import { CatalogBox } from "@/components/shared/catalog-box"
import { genres } from "@/data/genres"
import { findGenre } from "@/lib/find-genre"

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

      <section className="pt-35.5 lg:pt-49.5 2xl:pt-55">
        <h2 className="sr-only">The 10 most popular {genre.name} movies</h2>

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
