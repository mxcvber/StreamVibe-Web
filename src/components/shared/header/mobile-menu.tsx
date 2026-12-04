import { MenuIcon } from "lucide-react"
import { BellIcon } from "@/components/icons/bell"
import { SearchIcon } from "@/components/icons/search"
import { Button } from "@/components/shared/ui/button"
import { Sheet, SheetContent, SheetFooter, SheetTitle, SheetTrigger } from "@/components/shared/ui/sheet"
import { cn } from "@/lib/utils"
import { MobileNav } from "./mobile-nav"

export function MobileMenu({ className }: { className?: string }) {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary" size="icon" aria-label="Open menu" className={cn("p-2.75", className)}>
          <MenuIcon />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" aria-describedby={undefined} className="gap-0 border-black-12">
        <SheetTitle className="sr-only">Menu</SheetTitle>

        <MobileNav />

        <SheetFooter className="flex-row gap-2.5">
          <Button variant="secondary" size="icon" aria-label="Search">
            <SearchIcon />
          </Button>

          <Button variant="secondary" size="icon" aria-label="Notifications">
            <BellIcon />
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
