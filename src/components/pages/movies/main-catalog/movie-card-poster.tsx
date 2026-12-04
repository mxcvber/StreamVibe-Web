import type { ReactNode } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

type MovieCardPosterProps = {
  src: string
  alt: string
  sizes: string
  eager?: boolean
  className?: string
  children?: ReactNode
}

export function MovieCardPoster({ src, alt, sizes, eager = false, className, children }: MovieCardPosterProps) {
  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : undefined} className="object-cover" />
      {children}
    </div>
  )
}
