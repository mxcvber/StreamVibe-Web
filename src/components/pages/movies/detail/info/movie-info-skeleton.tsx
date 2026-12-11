import { BanknotesIcon } from "@/components/icons/banknotes"
import { CalendarIcon } from "@/components/icons/calendar"
import { ClockOutlineIcon } from "@/components/icons/clock-outline"
import { FlagIcon } from "@/components/icons/flag"
import { GlobeIcon } from "@/components/icons/globe"
import { SquaresIcon } from "@/components/icons/squares"
import { StarOutlineIcon } from "@/components/icons/star-outline"
import { TrendingUpIcon } from "@/components/icons/trending-up"
import { Skeleton } from "@/components/shared/ui/skeleton"
import { InfoItem } from "./info-item"

export function MovieInfoSkeleton() {
  return (
    <div className="movie-detail-box">
      <h2 className="sr-only">Details</h2>

      <dl aria-hidden="true" className="flex flex-col gap-5 lg:gap-6 2xl:gap-7.5">
        <InfoItem icon={<CalendarIcon />} label="Release Date">
          <ValueSkeleton />
        </InfoItem>

        <InfoItem icon={<ClockOutlineIcon />} label="Runtime">
          <ValueSkeleton />
        </InfoItem>

        <InfoItem icon={<FlagIcon />} label="Country of Origin">
          <ChipsSkeleton count={2} />
        </InfoItem>

        <InfoItem icon={<StarOutlineIcon />} label="Ratings">
          <div className="grid max-w-84 grid-cols-2 gap-4 2xl:max-w-none 2xl:gap-5">
            <Skeleton className="h-17 rounded-sm lg:h-19.25 2xl:h-24" />
            <Skeleton className="h-17 rounded-sm lg:h-19.25 2xl:h-24" />
          </div>
        </InfoItem>

        <InfoItem icon={<SquaresIcon />} label="Genres">
          <ChipsSkeleton count={3} />
        </InfoItem>

        <InfoItem icon={<BanknotesIcon />} label="Budget">
          <ValueSkeleton />
        </InfoItem>

        <InfoItem icon={<TrendingUpIcon />} label="Revenue">
          <ValueSkeleton />
        </InfoItem>

        <InfoItem icon={<GlobeIcon />} label="Homepage">
          <ValueSkeleton />
        </InfoItem>
      </dl>
    </div>
  )
}

function ValueSkeleton() {
  return (
    <div className="flex h-6 items-center 2xl:h-7.5">
      <Skeleton className="h-4 w-32 2xl:h-5 2xl:w-40" />
    </div>
  )
}

function ChipsSkeleton({ count }: { count: number }) {
  return (
    <div className="flex gap-2.5">
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className="h-8.25 w-20 rounded-[6px] 2xl:h-10.75 2xl:w-24 2xl:rounded-sm" />
      ))}
    </div>
  )
}
