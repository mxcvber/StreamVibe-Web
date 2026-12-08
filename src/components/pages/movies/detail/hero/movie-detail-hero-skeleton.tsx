import { MovieDetailHeroFrame } from "@/components/pages/movies/detail/hero/movie-detail-hero-frame"
import { Skeleton } from "@/components/shared/ui/skeleton"

export function MovieDetailHeroSkeleton() {
  return (
    <MovieDetailHeroFrame>
      <Skeleton className="absolute inset-0 rounded-none" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background to-background/0" />

      <div aria-hidden="true" className="relative flex w-full flex-col items-center gap-5 lg:gap-6 2xl:gap-7.5">
        <div className="flex w-full flex-col items-center gap-0.5 lg:max-w-250 2xl:max-w-298.5 2xl:gap-1">
          <Skeleton className="h-9 w-32 lg:h-11.25 lg:w-48 2xl:h-14.25 2xl:w-72" />
          <Skeleton className="hidden h-6 w-full lg:block 2xl:h-6.75" />
        </div>

        <div className="flex w-full items-center gap-5 md:w-auto">
          <Skeleton className="h-13 flex-1 md:w-32 md:flex-none 2xl:h-14 2xl:w-39.25" />
          <Skeleton className="size-12 2xl:size-14" />
        </div>
      </div>
    </MovieDetailHeroFrame>
  )
}
