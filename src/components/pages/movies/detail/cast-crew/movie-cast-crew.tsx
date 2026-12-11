import { TooltipProvider } from "@/components/shared/ui/tooltip"
import type { MovieDetailView, MoviePerson } from "@/types/convert-movie"
import PeopleRow from "./people-row"

interface MovieCastCrewProps {
  cast: MovieDetailView["cast"]
  crew: MovieDetailView["crew"]
}

export function MovieCastCrew({ cast, crew }: MovieCastCrewProps) {
  return (
    <TooltipProvider>
      <div className="flex flex-col gap-5 2xl:gap-7.5">
        <PeopleRow
          id="movie-cast"
          title="Cast"
          people={cast}
          emptyMessage="There's no cast listed for this movie yet."
        />

        <PeopleRow
          id="movie-crew"
          title="Crew"
          people={crew}
          emptyMessage="There's no crew listed for this movie yet."
        />
      </div>
    </TooltipProvider>
  )
}
