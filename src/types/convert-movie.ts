/** What a "Trending Now" card renders. */
export type TrendingMovie = {
  id: number
  title: string
  posterUrl: string
  runtime: { long: string; short: string } | null
  views: string | null
}

/** What a "New Releases" card renders. */
export type NewRelease = {
  id: number
  title: string
  posterUrl: string
  releaseDate: string
  releasedOn: string
}

/** What a "Must - Watch Movies" card renders. */
export type MustWatch = {
  id: number
  title: string
  posterUrl: string
  runtime: string | null
  stars: number
  votes: string
}

//////////////////////////////////////// Detail Movie ////////////////////////////////////////

/** A card in the movie page's Cast or Crew carousel. */
export type MoviePerson = {
  id: number
  name: string
  photoUrl: string | null
  /** The character for cast, the jobs for crew; `null` hides the caption. */
  role: string | null
}

/** A Ratings card: `stars` for `StarRating`, `score` out of 5 ("3.6"). */
export type MovieRating = {
  stars: number
  score: string
}

/**
 * What the movie page renders, one chunk per section, so each section takes
 * only its own (`MovieDetailView["hero"]`). In `info`, `null` or `[]` hides an item.
 */
export type MovieDetailView = {
  hero: {
    title: string
    tagline: string | null
    imageUrl: string
  }
  description: string | null
  info: {
    releaseDate: string | null
    runtime: string | null
    countries: string[]
    ratings: { tmdb: MovieRating; streamVibe: MovieRating | null }
    genres: string[]
    budget: string | null
    revenue: string | null
    homepage: { href: string; label: string } | null
  }
  cast: MoviePerson[]
  crew: MoviePerson[]
}
