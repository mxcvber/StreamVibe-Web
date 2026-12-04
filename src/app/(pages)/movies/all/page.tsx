import type { Metadata } from "next"
import { Fragment, Suspense } from "react"
import { Container } from "@/components/shared/container"
import { MovieBrowser } from "@/features/browse-movies/components/all-movies/movie-browser"
import { MovieBrowserFallback } from "@/features/browse-movies/components/all-movies/movie-browser-fallback"
import { CatalogBox } from "@/components/shared/catalog-box"

export const metadata: Metadata = {
  title: "All Movies",
}

export default function AllMoviesPage({ searchParams }: PageProps<"/movies/all">) {
  return (
    <Fragment>
      <h1 className="sr-only">All movies</h1>

      <section className="pt-35.5 lg:pt-49.5 2xl:pt-55">
        <h2 className="sr-only">Browse all movies</h2>

        <Container>
          <CatalogBox label="All Movies">
            <Suspense fallback={<MovieBrowserFallback />}>
              <MovieBrowser searchParams={searchParams} />
            </Suspense>
          </CatalogBox>
        </Container>
      </section>
    </Fragment>
  )
}
