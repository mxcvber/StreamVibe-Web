"use client"

import { type MovieFilters } from "@/features/browse-movies/types"
import { usePathname, useRouter } from "next/navigation"
import { useOptimistic, useTransition } from "react"
import { BrowseMessage } from "@/features/browse-movies/components/browse-message"
import { movieFiltersToSearch } from "@/features/browse-movies/lib/movie-filters"
import Sorting from "./sorting"
import Rating from "./rating"

interface CatalogToolbarProps {
  filters: MovieFilters
  disabled?: boolean
}

export function CatalogToolbar({ filters, disabled = false }: CatalogToolbarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [shown, setShown] = useOptimistic(filters)
  const [, startTransition] = useTransition()

  function apply(next: MovieFilters) {
    // setShown from useOptimistic works only inside a transition.
    // The fake value lives exactly as long as the transition works
    startTransition(() => {
      setShown(next)
      // This line moves the browser to a new URL that holds the chosen filters,
      // without reloading the page and without scrolling.
      router.push(`${pathname}${movieFiltersToSearch(next)}`, { scroll: false })
    })
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-end md:justify-between">
        <Sorting apply={apply} shown={shown} disabled={disabled} />
        <Rating apply={apply} shown={shown} disabled={disabled} />
      </div>

      {shown.sort === "upcoming" && (
        <BrowseMessage className="text-12 lg:text-14 2xl:text-14">Movies not released yet, soonest first.</BrowseMessage>
      )}
    </div>
  )
}
