import type { MovieDetailView } from "@/types/convert-movie"

const HEADING_ID = "movie-description"

interface MovieDescriptionProps {
  description: MovieDetailView["description"]
}

export function MovieDescription({ description }: MovieDescriptionProps) {
  return (
    <section aria-labelledby={HEADING_ID} className="movie-detail-box gap-2 lg:gap-2.5 2xl:gap-3.5">
      <h2 id={HEADING_ID} className="movie-detail-label">
        Description
      </h2>

      {description ? (
        <p className="text-14 font-medium lg:text-16 2xl:text-18">{description}</p>
      ) : (
        <p className="text-14 font-medium text-grey-60 lg:text-16 2xl:text-18">
          There&apos;s no description for this movie yet.
        </p>
      )}
    </section>
  )
}
