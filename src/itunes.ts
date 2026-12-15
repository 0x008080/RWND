// The reveal's song: one iTunes Search API call, made only once RWND has
// guessed right. No key needed. The preview is a 30-second clip that Apple
// lets us stream (not download or re-host) to promote the music, with a link
// back to Apple Music.

export type Track = {
  artist: string
  title: string
  album: string
  artwork: string
  previewUrl: string
  appleMusicUrl: string
}

type ItunesSong = {
  wrapperType?: string
  kind?: string
  artistName?: string
  trackName?: string
  collectionName?: string
  artworkUrl100?: string
  previewUrl?: string
  trackViewUrl?: string
}

// "Beyoncé" and "BEYONCE" match; "&" and "and" match.
export function normalize(name: string): string {
  return name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

// iTunes artwork URLs end in e.g. "100x100bb.jpg"; asking for a bigger size
// gets a bigger image.
export function bigArtwork(url: string, size = 600): string {
  return url.replace(/\/\d+x\d+bb\./, `/${size}x${size}bb.`)
}

// The first song (search results are roughly by popularity) that is credited
// to the artist alone and has a preview. Features and covers by other artists
// are skipped.
export function pickTrack(results: ItunesSong[], artist: string): Track | null {
  const want = normalize(artist)
  for (const r of results) {
    if (r.kind !== 'song' || !r.previewUrl || !r.trackName || !r.artistName) continue
    if (normalize(r.artistName) !== want) continue
    return {
      artist: r.artistName,
      title: r.trackName,
      album: r.collectionName ?? '',
      artwork: r.artworkUrl100 ? bigArtwork(r.artworkUrl100) : '',
      previewUrl: r.previewUrl,
      appleMusicUrl: r.trackViewUrl ?? `https://music.apple.com/us/search?term=${encodeURIComponent(artist)}`,
    }
  }
  return null
}

function searchUrl(artist: string): string {
  const q = new URLSearchParams({ term: artist, media: 'music', entity: 'song', limit: '25', country: 'US' })
  return `https://itunes.apple.com/search?${q}`
}

// Browsers don't always get CORS headers back from iTunes, so if fetch is
// blocked, fall back to JSONP (the API supports a `callback` parameter).
function jsonp<T>(url: string, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const name = `rwndItunes${Math.random().toString(36).slice(2)}`
    const script = document.createElement('script')
    const w = window as unknown as Record<string, unknown>
    const cleanup = () => {
      delete w[name]
      script.remove()
      signal.removeEventListener('abort', onAbort)
    }
    const onAbort = () => {
      cleanup()
      reject(new DOMException('Aborted', 'AbortError'))
    }
    w[name] = (data: T) => {
      cleanup()
      resolve(data)
    }
    script.onerror = () => {
      cleanup()
      reject(new Error('iTunes request failed'))
    }
    signal.addEventListener('abort', onAbort)
    script.src = `${url}&callback=${name}`
    document.head.append(script)
  })
}

export async function findTrack(artist: string, signal: AbortSignal): Promise<Track | null> {
  const url = searchUrl(artist)
  let data: { results?: ItunesSong[] }
  try {
    const res = await fetch(url, { signal })
    if (!res.ok) throw new Error(`iTunes returned ${res.status}`)
    data = await res.json()
  } catch (e) {
    if (signal.aborted) throw e
    data = await jsonp(url, signal)
  }
  return pickTrack(data.results ?? [], artist)
}
