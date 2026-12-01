import { Card } from "@/components/shared/ui/card"
import { Skeleton } from "@/components/shared/ui/skeleton"

const PLACEHOLDERS = 10

export function MovieGridSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5 2xl:grid-cols-5 2xl:gap-7.5"
    >
      {Array.from({ length: PLACEHOLDERS }, (_, index) => (
        <Card key={index} className="gap-3 rounded-md p-2.75 lg:gap-4 lg:p-3.75 2xl:gap-5 2xl:rounded-lg 2xl:p-4.75">
          <Skeleton className="aspect-2/3 rounded-md 2xl:rounded-lg" />

          <div className="flex flex-col gap-1.5 lg:gap-2">
            <Skeleton className="h-5.25 w-3/4 rounded-sm lg:h-6 2xl:h-6.75" />
            <Skeleton className="h-3.5 w-18.5 rounded-sm 2xl:h-4.5 2xl:w-24.5" />
          </div>
        </Card>
      ))}
    </div>
  )
}
