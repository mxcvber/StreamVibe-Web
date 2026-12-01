import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface BrowseMessageProps {
  children: ReactNode
  className?: string
}

export function BrowseMessage({ children, className }: BrowseMessageProps) {
  return <p className={cn("text-14 text-grey-60 lg:text-16 2xl:text-18", className)}>{children}</p>
}
