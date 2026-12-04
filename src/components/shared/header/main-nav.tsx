"use client"

import { Suspense } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { buttonVariants } from "@/components/shared/ui/button"
import { siteConfig } from "@/data/site-config"
import { isActive } from "@/lib/nav"
import { cn } from "@/lib/utils"

export function MainNav({ className }: { className?: string }) {
  return (
    <nav
      aria-label="Main"
      className={cn(
        "flex items-center gap-4 rounded-lg border-4 border-black-12 bg-black-06 p-1 2xl:gap-7.5 2xl:p-1.5",
        className,
      )}
    >
      {/* On a route whose params aren't known at build time, usePathname() suspends during
          prerender, so the static shell gets this fallback (no active link) instead of
          failing the build. */}
      <Suspense fallback={<MainNavLinks pathname={null} />}>
        <ActiveMainNavLinks />
      </Suspense>
    </nav>
  )
}

function ActiveMainNavLinks() {
  return <MainNavLinks pathname={usePathname()} />
}

function MainNavLinks({ pathname }: { pathname: string | null }) {
  return siteConfig.mainNav.map((item) => {
    const active = pathname !== null && isActive(pathname, item.href)

    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={
          active
            ? cn(buttonVariants({ variant: "secondary", size: "sm" }), "border-transparent")
            : "rounded-sm text-14 text-grey-75 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 2xl:text-18"
        }
      >
        {item.title}
      </Link>
    )
  })
}
