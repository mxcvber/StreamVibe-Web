import { BookmarkIcon } from "@/components/icons/bookmark"
import { PlayIcon } from "@/components/icons/play"
import { Button } from "@/components/shared/ui/button"

export function MovieActions() {
  return (
    <div className="flex w-full items-center gap-5 md:w-auto">
      <Button type="button" size="lg" className="flex-1 md:flex-none">
        <PlayIcon />
        Play Now
      </Button>

      <Button type="button" variant="surface" size="icon-lg" aria-label="Add to bookmarks">
        <BookmarkIcon />
      </Button>
    </div>
  )
}
