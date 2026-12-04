"use client"

import { useState, useTransition } from "react"
import { Button } from "@/components/shared/ui/button"
import { BrowseMessage } from "@/features/browse-movies/components/browse-message"
import { MovieCard } from "@/features/browse-movies/components/movie-card"
import { EAGER_CARD_COUNT, type MoviesPage } from "@/features/browse-movies/types"

interface MovieGridProps {
  initialPage: MoviesPage
  loadMoreAction: (cursor: number) => Promise<MoviesPage>
}

export function MovieGrid({ initialPage, loadMoreAction }: MovieGridProps) {
  const [movies, setMovies] = useState(initialPage.movies)
  const [cursor, setCursor] = useState(initialPage.nextCursor)
  const [failed, setFailed] = useState(false)
  const [isPending, startTransition] = useTransition()

  function loadMore() {
    if (cursor === null) return
    setFailed(false)

    startTransition(async () => {
      try {
        const page = await loadMoreAction(cursor)

        // Updates after an `await` need their own transition to stay part of it.
        startTransition(() => {
          setMovies((loaded) => {
            // A cache refresh between pages can move a movie across the page
            // boundary; skip the repeat instead of rendering it twice.
            const ids = new Set(loaded.map((movie) => movie.id))
            return [...loaded, ...page.movies.filter((movie) => !ids.has(movie.id))]
          })
          setCursor(page.nextCursor)
        })
      } catch (error) {
        console.error("Failed to load more movies", error)
        setFailed(true)
      }
    })
  }

  return (
    <div className="flex flex-col items-center gap-6 lg:gap-10 2xl:gap-12.5">
      <ul className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-5 2xl:grid-cols-5 2xl:gap-7.5">
        {movies.map((movie, index) => (
          <li key={movie.id} className="flex flex-col *:flex-1">
            <MovieCard movie={movie} eager={index < EAGER_CARD_COUNT} />
          </li>
        ))}
      </ul>

      {cursor !== null && (
        <div className="flex flex-col items-center gap-3">
          <div aria-live="polite">
            {failed && <BrowseMessage>We couldn&apos;t load more movies. Please try again.</BrowseMessage>}
          </div>

          <Button variant="secondary" onClick={loadMore} disabled={isPending}>
            {isPending ? "Loading…" : failed ? "Try again" : "Load more"}
          </Button>
        </div>
      )}
    </div>
  )
}
