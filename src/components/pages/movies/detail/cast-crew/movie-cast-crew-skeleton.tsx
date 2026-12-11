import { Skeleton } from "@/components/shared/ui/skeleton"

export function MovieCastCrewSkeleton() {
  return (
    <div className="flex flex-col gap-5 2xl:gap-7.5">
      <PeopleRowSkeleton title="Cast" />
      <PeopleRowSkeleton title="Crew" />
    </div>
  )
}

function PeopleRowSkeleton({ title }: { title: string }) {
  return (
    <div className="movie-detail-box gap-4 lg:gap-5 2xl:gap-7.5">
      <div className="flex items-center gap-7.5">
        <h2 className="movie-detail-label flex-1">{title}</h2>

        <div aria-hidden="true" className="flex gap-2 2xl:gap-2.5">
          <Skeleton className="size-11 rounded-full 2xl:size-13" />
          <Skeleton className="size-11 rounded-full 2xl:size-13" />
        </div>
      </div>

      <div aria-hidden="true" className="-ml-2.5 flex overflow-hidden 2xl:-ml-5">
        {Array.from({ length: 8 }, (_, index) => (
          <div
            key={index}
            className="flex min-w-0 shrink-0 grow-0 basis-1/4 flex-col gap-2 pl-2.5 sm:basis-1/6 lg:basis-1/8 lg:gap-2.5 2xl:pl-5"
          >
            <Skeleton className="aspect-70/75 rounded-md lg:aspect-87.5/89 2xl:aspect-[102.13/109] 2xl:rounded-lg" />

            <div className="flex h-4.5 items-center lg:h-5.25">
              <Skeleton className="h-3 w-3/4 lg:h-3.5" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
