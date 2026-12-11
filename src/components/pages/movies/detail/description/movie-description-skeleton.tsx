import { Skeleton } from "@/components/shared/ui/skeleton"
import { cn } from "@/lib/utils"

// Five lines on phones and three from lg, about a typical overview's length.
const LINES = [
  { line: "", bar: "w-full" },
  { line: "", bar: "w-full" },
  { line: "", bar: "w-full lg:w-2/3" },
  { line: "lg:hidden", bar: "w-full" },
  { line: "lg:hidden", bar: "w-2/3" },
]

export function MovieDescriptionSkeleton() {
  return (
    <div className="movie-detail-box gap-2 lg:gap-2.5 2xl:gap-3.5">
      <h2 className="movie-detail-label">Description</h2>

      <div aria-hidden="true">
        {LINES.map(({ line, bar }, index) => (
          <div key={index} className={cn("flex h-5.25 items-center lg:h-6 2xl:h-6.75", line)}>
            <Skeleton className={cn("h-3.5 lg:h-4 2xl:h-4.5", bar)} />
          </div>
        ))}
      </div>
    </div>
  )
}
