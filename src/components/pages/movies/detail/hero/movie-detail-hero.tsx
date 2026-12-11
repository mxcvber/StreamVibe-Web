import Image from "next/image"
import { MovieActions } from "@/components/pages/movies/detail/hero/movie-actions"
import { MovieDetailFrame } from "@/components/pages/movies/detail/movie-detail-frame"
import type { MovieDetailView } from "@/types/convert-movie"

const TITLE_ID = "movie-title"

interface MovieDetailHeroProps {
  movieHero: MovieDetailView["hero"]
}

export function MovieDetailHero({ movieHero }: MovieDetailHeroProps) {
  return (
    <MovieDetailFrame aria-labelledby={TITLE_ID}>
      <Image
        src={movieHero.imageUrl}
        alt=""
        fill
        loading="eager"
        fetchPriority="high"
        sizes="(min-width: 1756px) 1596px, (min-width: 1024px) calc(100vw - 160px), (min-width: 768px) calc(100vw - 80px), calc(100vw - 32px)"
        className="object-cover"
      />

      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-background to-background/0" />

      <div className="relative flex w-full flex-col items-center gap-5 lg:gap-6 2xl:gap-7.5">
        <div className="flex flex-col items-center gap-0.5 text-center lg:max-w-250 2xl:max-w-298.5 2xl:gap-1">
          <h1 id={TITLE_ID} className="text-24 font-bold lg:text-30 2xl:text-38">
            {movieHero.title}
          </h1>

          {movieHero.tagline && (
            <p className="hidden text-16 text-muted-foreground lg:line-clamp-1 2xl:text-18">{movieHero.tagline}</p>
          )}
        </div>

        <MovieActions />
      </div>
    </MovieDetailFrame>
  )
}
