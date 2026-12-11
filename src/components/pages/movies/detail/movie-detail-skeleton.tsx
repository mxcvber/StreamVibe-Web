import { Fragment } from "react"
import { MovieCastCrewSkeleton } from "@/components/pages/movies/detail/cast-crew/movie-cast-crew-skeleton"
import { MovieDescriptionSkeleton } from "@/components/pages/movies/detail/description/movie-description-skeleton"
import { MovieDetailHeroSkeleton } from "@/components/pages/movies/detail/hero/movie-detail-hero-skeleton"
import { MovieInfoSkeleton } from "@/components/pages/movies/detail/info/movie-info-skeleton"
import { MovieDetailBody } from "@/components/pages/movies/detail/movie-detail-body"

export function MovieDetailSkeleton() {
  return (
    <Fragment>
      <MovieDetailHeroSkeleton />

      <MovieDetailBody
        description={<MovieDescriptionSkeleton />}
        info={<MovieInfoSkeleton />}
        castCrew={<MovieCastCrewSkeleton />}
      />
    </Fragment>
  )
}
