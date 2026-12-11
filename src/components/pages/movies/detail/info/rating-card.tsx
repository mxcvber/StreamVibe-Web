import { StarRating } from "@/components/shared/star-rating"
import type { MovieRating } from "@/types/convert-movie"

interface RatingCardProps {
  source: string
  rating: MovieRating | null
}

export function RatingCard({ source, rating }: RatingCardProps) {
  return (
    <div className="flex flex-col gap-0.5 rounded-sm border border-black-15 bg-black-08 p-2.75 lg:gap-1 lg:p-3.25 2xl:p-3.75">
      <p className="text-14 font-semibold lg:text-16 2xl:text-20">{source}</p>

      {rating ? (
        <p className="flex items-center gap-0.5 text-14 font-medium 2xl:gap-1 2xl:text-20">
          <StarRating value={rating.stars} className="[&_svg]:size-4.5 2xl:[&_svg]:size-6" />
          {rating.score}
          <span className="sr-only"> out of 5</span>
        </p>
      ) : (
        <p className="text-14 font-medium text-grey-60 2xl:text-20">No ratings yet</p>
      )}
    </div>
  )
}
