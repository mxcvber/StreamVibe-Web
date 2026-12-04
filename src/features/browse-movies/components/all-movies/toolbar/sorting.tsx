import { ToggleGroup, ToggleGroupItem } from "@/components/shared/ui/toggle-group"
import { MOVIE_SORTS, type MovieSort, type ToolbarProps } from "@/features/browse-movies/types"

const movieSortLabels = {
  popular: "Popular",
  "top-rated": "Top rated",
  newest: "Newest",
  upcoming: "Upcoming",
} satisfies Record<MovieSort, string>

const SORT_LABEL_ID = "movies-sort-label"

const Sorting = ({ apply, shown, disabled = false }: ToolbarProps) => {
  function changeSort(value: string) {
    const sort = MOVIE_SORTS.find((option) => option === value)
    if (sort && sort !== shown.sort) apply({ ...shown, sort })
  }

  return (
    <div className="flex flex-col gap-2">
      <span id={SORT_LABEL_ID} className="catalog-toolbar-label">
        Sort by
      </span>

      <ToggleGroup
        type="single"
        value={shown.sort}
        onValueChange={changeSort}
        disabled={disabled}
        variant="outline"
        size="lg"
        aria-labelledby={SORT_LABEL_ID}
        className="grid w-full grid-cols-2 sm:flex sm:w-fit"
      >
        {MOVIE_SORTS.map((sort) => (
          <ToggleGroupItem key={sort} value={sort} className="catalog-toolbar-item">
            {movieSortLabels[sort]}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

export default Sorting
