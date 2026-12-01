import { Suspense } from "react"
import { AllMovies } from "@/features/browse-movies/components/all-movies/all-movies"
import { CatalogToolbar } from "@/features/browse-movies/components/all-movies/toolbar/catalog-toolbar"
import { MovieGridSkeleton } from "@/features/browse-movies/components/movie-grid-skeleton"
import { movieFiltersToSearch, parseMovieFilters } from "@/features/browse-movies/lib/movie-filters"

interface MovieBrowserProps {
  searchParams: PageProps<"/movies/all">["searchParams"]
}

export async function MovieBrowser({ searchParams }: MovieBrowserProps) {
  const filters = parseMovieFilters(await searchParams)

  return (
    <div className="flex flex-col gap-6 lg:gap-10 2xl:gap-12.5">
      <CatalogToolbar filters={filters} />

      <Suspense key={movieFiltersToSearch(filters)} fallback={<MovieGridSkeleton />}>
        <AllMovies filters={filters} />
      </Suspense>
    </div>
  )
}
