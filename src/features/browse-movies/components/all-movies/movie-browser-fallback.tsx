import { movieBrowserClassName } from '@/features/browse-movies/components/browse-variants'
import { CatalogToolbar } from '@/features/browse-movies/components/all-movies/toolbar/catalog-toolbar'
import { MovieGridSkeleton } from '@/features/browse-movies/components/movie-grid-skeleton'
import { DEFAULT_MOVIE_SORT } from '@/features/browse-movies/lib/movie-filters'

/**
 * Stands in for `MovieBrowser` until the URL has been read: the real toolbar,
 * disabled in its default state, over the grid skeleton.
 */
export function MovieBrowserFallback() {
  return (
    <div className={movieBrowserClassName}>
      <CatalogToolbar filters={{ sort: DEFAULT_MOVIE_SORT, rating: null }} disabled />
      <MovieGridSkeleton />
    </div>
  )
}
