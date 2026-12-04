import { MovieCardPoster } from "@/components/pages/movies/main-catalog/movie-card-poster"
import CardWrapper from "@/components/shared/card-wrapper"
import { StarRating } from "@/components/shared/star-rating"
import type { CatalogMovie } from "@/features/browse-movies/types"

interface MovieCardProps {
  movie: CatalogMovie
  rank?: number
  eager?: boolean
}

export function MovieCard({ movie, rank, eager }: MovieCardProps) {
  return (
    <CardWrapper
      href={`/movies/${movie.id}`}
      className="gap-3 rounded-md p-2.75 lg:gap-4 lg:p-3.75 2xl:gap-5 2xl:rounded-lg 2xl:p-4.75"
    >
      <MovieCardPoster
        src={movie.posterUrl}
        alt=""
        eager={eager}
        sizes="(min-width: 1536px) 236px, (min-width: 1024px) 20vw, (min-width: 640px) 30vw, 45vw"
        className="aspect-2/3 rounded-md 2xl:rounded-lg"
      >
        {rank !== undefined && (
          <p className="absolute top-2 left-2 rounded-lg bg-primary px-2 py-[6.5px] text-12 leading-none font-semibold 2xl:top-3 2xl:left-3 2xl:px-2.5 2xl:py-2 2xl:text-16">
            <span className="sr-only">Rank </span>#{rank}
          </p>
        )}
      </MovieCardPoster>

      <div className="flex flex-col gap-1.5 lg:gap-2">
        <h3 title={movie.title} className="line-clamp-1 text-14 font-semibold lg:text-16 2xl:text-18">
          {movie.title}
        </h3>

        <p className="flex">
          <span className="sr-only">Rated {movie.stars} out of 5</span>
          <StarRating value={movie.stars} />
        </p>
      </div>
    </CardWrapper>
  )
}
