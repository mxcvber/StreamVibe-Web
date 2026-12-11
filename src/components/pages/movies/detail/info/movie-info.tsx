import { BanknotesIcon } from "@/components/icons/banknotes"
import { CalendarIcon } from "@/components/icons/calendar"
import { ClockOutlineIcon } from "@/components/icons/clock-outline"
import { FlagIcon } from "@/components/icons/flag"
import { GlobeIcon } from "@/components/icons/globe"
import { SquaresIcon } from "@/components/icons/squares"
import { StarOutlineIcon } from "@/components/icons/star-outline"
import { TrendingUpIcon } from "@/components/icons/trending-up"
import type { MovieDetailView } from "@/types/convert-movie"
import InfoChips from "./info-chips"
import { InfoItem } from "./info-item"
import { RatingCard } from "./rating-card"

const HEADING_ID = "movie-info"

interface MovieInfoProps {
  info: MovieDetailView["info"]
}

export function MovieInfo({ info }: MovieInfoProps) {
  return (
    <section aria-labelledby={HEADING_ID} className="movie-detail-box">
      <h2 id={HEADING_ID} className="sr-only">
        Details
      </h2>

      <dl className="flex flex-col gap-5 lg:gap-6 2xl:gap-7.5">
        {info.releaseDate && (
          <InfoItem icon={<CalendarIcon />} label="Release Date">
            {info.releaseDate}
          </InfoItem>
        )}

        {info.runtime && (
          <InfoItem icon={<ClockOutlineIcon />} label="Runtime">
            {info.runtime}
          </InfoItem>
        )}

        {info.countries.length > 0 && (
          <InfoItem icon={<FlagIcon />} label="Country of Origin">
            <InfoChips items={info.countries} />
          </InfoItem>
        )}

        <InfoItem icon={<StarOutlineIcon />} label="Ratings">
          <div className="grid max-w-84 grid-cols-2 gap-4 2xl:max-w-none 2xl:gap-5">
            <RatingCard source="TMDB" rating={info.ratings.tmdb} />
            <RatingCard source="StreamVibe" rating={info.ratings.streamVibe} />
          </div>
        </InfoItem>

        {info.genres.length > 0 && (
          <InfoItem icon={<SquaresIcon />} label="Genres">
            <InfoChips items={info.genres} />
          </InfoItem>
        )}

        {info.budget && (
          <InfoItem icon={<BanknotesIcon />} label="Budget">
            {info.budget}
          </InfoItem>
        )}

        {info.revenue && (
          <InfoItem icon={<TrendingUpIcon />} label="Revenue">
            {info.revenue}
          </InfoItem>
        )}

        {info.homepage && (
          <InfoItem icon={<GlobeIcon />} label="Homepage">
            <a
              href={info.homepage.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-xs underline decoration-black-30 underline-offset-4 transition-colors outline-none hover:decoration-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              {info.homepage.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </InfoItem>
        )}
      </dl>
    </section>
  )
}
