import type {
  CarouselMustWatch,
  CarouselNewReleases,
  CarouselTopInGenres,
  CarouselTrendingNow,
  MovieDetail,
} from "@/api/types"
import type { Genre } from "@/data/genres"
import { slugify } from "@/lib/slugify"
import { tmdbBackdropUrl, tmdbPosterUrl, tmdbProfileUrl } from "@/lib/tmdb-image"
import type { MovieDetailView, MustWatch, NewRelease, TrendingMovie } from "@/types/convert-movie"
import { formatCount, formatCountry, formatMoney, formatReleaseDate, formatRuntime } from "./format"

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

export function toMovieDetail(movie: MovieDetail): MovieDetailView {
  const { title, tagline, backdropPath, posterPath, releaseDate, runtime, budget, revenue } = movie

  return {
    hero: {
      title,
      tagline,
      imageUrl: backdropPath ? tmdbBackdropUrl(backdropPath) : tmdbPosterUrl(posterPath, "original"),
    },

    description: movie.overview,

    info: {
      releaseDate: releaseDate === null ? null : formatReleaseDate(releaseDate, "long"),
      runtime: runtime === null ? null : formatRuntime(runtime),
      countries: movie.originCountry.map(formatCountry),
      ratings: {
        tmdb: { stars: Math.round(movie.voteAverage) / 2, score: (movie.voteAverage / 2).toFixed(1) },
        streamVibe:
          movie.streamVibeRating === null
            ? null
            : { stars: Math.round(movie.streamVibeRating * 2) / 2, score: movie.streamVibeRating.toFixed(1) },
      },
      genres: movie.genres.map((genre) => genre.name),
      budget: budget === null ? null : formatMoney(budget),
      revenue: revenue === null ? null : formatMoney(revenue),
      homepage: toHomepage(movie.homepage),
    },

    cast: movie.cast.map(({ id, name, profilePath, character }) => ({
      id,
      name,
      photoUrl: profilePath === null ? null : tmdbProfileUrl(profilePath, "h632"),
      role: character,
    })),

    crew: movie.crew.map(({ id, name, profilePath, jobs }) => ({
      id,
      name,
      photoUrl: profilePath === null ? null : tmdbProfileUrl(profilePath, "h632"),
      role: jobs.join(", ") || null,
    })),
  }
}

// The homepage comes from TMDB, so only an http(s) URL becomes a link.
function toHomepage(url: string | null) {
  if (!url) return null

  try {
    const { href, hostname, protocol } = new URL(url)
    if (protocol !== "https:" && protocol !== "http:") return null

    return { href, label: hostname.replace(/^www\./, "") }
  } catch {
    return null
  }
}
