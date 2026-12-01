import { StarIcon } from "@/components/icons/star"
import { ToggleGroup, ToggleGroupItem } from "@/components/shared/ui/toggle-group"
import { MOVIE_RATINGS, type ToolbarProps } from "@/features/browse-movies/types"

const RATING_LABEL_ID = "movies-rating-label"

const Rating = ({ apply, shown, disabled = false }: ToolbarProps) => {
  function changeRating(value: string) {
    const rating = MOVIE_RATINGS.find((option) => String(option) === value) ?? null
    if (rating !== shown.rating) apply({ ...shown, rating })
  }

  return (
    <div className="flex flex-col gap-2">
      <span id={RATING_LABEL_ID} className="catalog-toolbar-label">
        Rating
      </span>

      <ToggleGroup
        type="single"
        value={shown.rating === null ? "" : String(shown.rating)}
        onValueChange={changeRating}
        disabled={disabled}
        variant="outline"
        size="lg"
        aria-labelledby={RATING_LABEL_ID}
      >
        {MOVIE_RATINGS.map((rating) => (
          <ToggleGroupItem
            key={rating}
            value={String(rating)}
            aria-label={rating === 1 ? "1 star or less" : `${rating - 0.5} or ${rating} stars`}
            className="catalog-toolbar-item"
          >
            {rating}
            <StarIcon className="size-3.5 text-red-45 2xl:size-4" />
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  )
}

export default Rating
