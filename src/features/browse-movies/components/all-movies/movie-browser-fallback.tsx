import { CatalogToolbar } from "@/features/browse-movies/components/all-movies/toolbar/catalog-toolbar"
import { MovieGridSkeleton } from "@/features/browse-movies/components/movie-grid-skeleton"
import { DEFAULT_MOVIE_SORT } from "@/features/browse-movies/types"

export function MovieBrowserFallback() {
  return (
    <div className="flex flex-col gap-6 lg:gap-10 2xl:gap-12.5">
      <CatalogToolbar filters={{ sort: DEFAULT_MOVIE_SORT, rating: null }} disabled />
      <MovieGridSkeleton />
    </div>
  )
}
