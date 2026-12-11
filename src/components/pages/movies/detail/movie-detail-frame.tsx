import type { ReactNode } from "react"
import { Container } from "@/components/shared/container"
import { cn } from "@/lib/utils"

interface MovieDetailFrameProps {
  children: ReactNode
  className?: string
}

export function MovieDetailFrame({ children, className, ...props }: MovieDetailFrameProps) {
  return (
    <section className="pt-32 lg:pt-34.5 2xl:pt-42.5" {...props}>
      <Container>
        <div
          className={cn(
            "relative flex h-117 flex-col items-center justify-end overflow-hidden rounded-lg px-6 pt-6 pb-4 lg:h-177.25 lg:px-10 lg:pt-10 2xl:h-208.75 2xl:px-12.5 2xl:pt-12.5 2xl:pb-5",
            className,
          )}
        >
          {children}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-lg border border-black-15 mask-b-from-0%"
          />
        </div>
      </Container>
    </section>
  )
}
