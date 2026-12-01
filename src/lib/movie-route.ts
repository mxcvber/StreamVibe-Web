const MAX_MOVIE_ID = 2_147_483_647

export function parseMovieId(param: string): number | null {
  if (!/^\d+$/.test(param)) return null

  const id = Number(param)
  return id > 0 && id <= MAX_MOVIE_ID ? id : null
}
