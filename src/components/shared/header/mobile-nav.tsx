"use client"

import { Suspense } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { siteConfig } from "@/data/site-config"
import { isActive } from "@/lib/nav"
import { cn } from "@/lib/utils"
import { SheetClose } from "../ui/sheet"

export const MobileNav = () => {
  return (
    <nav aria-label="Main" className="mt-16 px-4">
      <ul className="flex flex-col gap-1">
        {/* On a route whose params aren't known at build time, usePathname() suspends during
                prerender, so the static shell gets this fallback (no active link) instead of
                failing the build. */}
        <Suspense fallback={<MobileNavLinks pathname={null} />}>
          <ActiveMobileNavLinks />
        </Suspense>
      </ul>
    </nav>
  )
}

function ActiveMobileNavLinks() {
  return <MobileNavLinks pathname={usePathname()} />
}

function MobileNavLinks({ pathname }: { pathname: string | null }) {
  return siteConfig.mainNav.map((item) => {
    const active = pathname !== null && isActive(pathname, item.href)

    return (
      <li key={item.href}>
        <SheetClose asChild>
          <Link
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "block rounded-sm px-4 py-3 text-18 font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              active ? "bg-secondary text-foreground" : "text-grey-75 hover:text-foreground",
            )}
          >
            {item.title}
          </Link>
        </SheetClose>
      </li>
    )
  })
}
