import type { Genre } from "@/data/genres"
import type {
  CarouselMustWatch,
  CarouselNewReleases,
  CarouselTopInGenres,
  CarouselTrendingNow,
  MovieDetail,
} from "@/api/types"
import type { MovieHero, MustWatch, NewRelease, TrendingMovie } from "@/types/convert-movie"
import { slugify } from "@/lib/slugify"
import { tmdbBackdropUrl, tmdbPosterUrl } from "@/lib/tmdb-image"
import { formatCount, formatReleaseDate, formatRuntime } from "./format"

const trendingViews: readonly number[] = [
  1_240_000, 986_000, 874_000, 812_000, 745_000, 690_000, 634_000, 581_000, 527_000, 476_000, 432_000, 389_000, 341_000,
  296_000, 254_000, 213_000, 178_000, 142_000, 96_000, 58_000,
]

export function toGenreTopCards(items: CarouselTopInGenres[]): Genre[] {
  return items.flatMap(({ id, name, movies }) => {
    const [a, b, c, d] = movies.map((movie) => tmdbPosterUrl(movie.posterPath))
    if (!d) return []

    return [{ id, slug: slugify(name), name, posters: [a, b, c, d] }]
  })
}

export function toTrendingMovies(items: CarouselTrendingNow[]): TrendingMovie[] {
  return items.map(({ id, title, posterPath, runtime }, index) => {
    const views = trendingViews[index]

    return {
      id,
      title,
      posterUrl: tmdbPosterUrl(posterPath, "w500"),
      runtime: runtime === null ? null : { long: formatRuntime(runtime), short: formatRuntime(runtime, "short") },
      views: views === undefined ? null : formatCount(views),
    }
  })
}

export function toNewReleases(items: CarouselNewReleases[]): NewRelease[] {
  return items.map(({ id, title, posterPath, releaseDate }) => ({
    id,
    title,
    posterUrl: tmdbPosterUrl(posterPath, "w500"),
    releaseDate,
    releasedOn: formatReleaseDate(releaseDate),
  }))
}

export function toMustWatch(items: CarouselMustWatch[]): MustWatch[] {
  return items.map(({ id, title, posterPath, runtime, voteAverage, voteCount }) => ({
    id,
    title,
    posterUrl: tmdbPosterUrl(posterPath, "w780"),
    runtime: runtime === null ? null : formatRuntime(runtime),
    stars: Math.round(voteAverage) / 2,
    votes: formatCount(voteCount),
  }))
}

//////////////////////////////////////// Detail Movie ////////////////////////////////////////

/** Maps the API's movie to the poster frame's shape. */
export function toMovieHero({ title, overview, backdropPath, posterPath }: MovieDetail): MovieHero {
  return {
    title,
    overview,
    imageUrl: backdropPath ? tmdbBackdropUrl(backdropPath) : tmdbPosterUrl(posterPath, "original"),
  }
}
