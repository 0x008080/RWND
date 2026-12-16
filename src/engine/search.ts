// Finding an artist from what a player types, for the stumped screen's
// "Who was it?" box. Forgiving about accents, punctuation, a leading "The",
// and stylings like A$AP or P!nk.

import type { Artist } from './artists'

export function searchKey(s: string): string {
  return s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/\$/g, 's')
    .replace(/!/g, 'i')
    .replace(/&/g, 'and')
    .replace(/^the\s+/, '')
    .replace(/[^a-z0-9]/g, '')
}

const keys = (a: Artist) => [a.name, ...(a.aka ?? [])].map(searchKey)

// The artist the text names exactly (by name or alias), if any.
export function findArtist(artists: Artist[], text: string): Artist | undefined {
  const k = searchKey(text)
  if (!k) return undefined
  return artists.find((a) => keys(a).includes(k))
}

// Artists whose name or alias contains the text, prefix matches first.
export function suggest(artists: Artist[], text: string, limit = 5): Artist[] {
  const k = searchKey(text)
  if (!k) return []
  const rank = (a: Artist) => {
    const ks = keys(a)
    if (ks.some((x) => x.startsWith(k))) return 0
    if (ks.some((x) => x.includes(k))) return 1
    return 2
  }
  return artists
    .map((a) => ({ a, r: rank(a) }))
    .filter((x) => x.r < 2)
    .sort((x, y) => x.r - y.r || x.a.name.localeCompare(y.a.name))
    .slice(0, limit)
    .map((x) => x.a)
}
