"use client"

import type { ComponentProps, ReactNode } from "react"
import { Carousel, CarouselContent, CarouselNext, CarouselPrevious } from "@/components/shared/ui/carousel"

interface PeopleCarouselProps extends Omit<ComponentProps<"div">, "children"> {
  id: string
  title: string
  opts: ComponentProps<typeof Carousel>["opts"]
  children: ReactNode
}

export function PeopleCarousel({ opts, children, id, title }: PeopleCarouselProps) {
  return (
    <Carousel opts={opts} className="movie-detail-box gap-4 lg:gap-5 2xl:gap-7.5" aria-labelledby={id}>
      <div className="flex items-center gap-7.5">
        <h2 id={id} className="movie-detail-label flex-1">
          {title}
        </h2>

        <div className="flex gap-2 2xl:gap-2.5">
          <CarouselPrevious variant="outline" size="icon-round" className="text-grey-60 hover:text-foreground" />
          <CarouselNext variant="outline" size="icon-round" className="text-grey-60 hover:text-foreground" />
        </div>
      </div>

      <CarouselContent className="-ml-2.5 2xl:-ml-5">{children}</CarouselContent>
    </Carousel>
  )
}
