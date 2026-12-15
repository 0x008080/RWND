import { describe, expect, it } from 'vitest'
import { bigArtwork, normalize, pickTrack } from './itunes'

const song = (artistName: string, trackName: string, extra: object = {}) => ({
  kind: 'song',
  artistName,
  trackName,
  collectionName: 'Album',
  artworkUrl100: 'https://is1-ssl.mzstatic.com/image/thumb/x/100x100bb.jpg',
  previewUrl: `https://audio.example/${trackName}.m4a`,
  trackViewUrl: `https://music.apple.com/us/song/${trackName}`,
  ...extra,
})

describe('normalize', () => {
  it('ignores accents, case and punctuation', () => {
    expect(normalize('Beyoncé')).toBe(normalize('BEYONCE'))
    expect(normalize('Guns N’ Roses')).toBe('guns n roses')
    expect(normalize('Simon & Garfunkel')).toBe(normalize('Simon and Garfunkel'))
  })
})

describe('bigArtwork', () => {
  it('swaps the size in an iTunes artwork URL', () => {
    expect(bigArtwork('https://x/thumb/abc/100x100bb.jpg')).toBe('https://x/thumb/abc/600x600bb.jpg')
  })
})

describe('pickTrack', () => {
  it('takes the first song credited to the artist alone with a preview', () => {
    const t = pickTrack(
      [
        song('Someone feat. Adele', 'Feature'),
        song('Adele', 'No Preview', { previewUrl: undefined }),
        { kind: 'music-video', artistName: 'Adele', trackName: 'Video', previewUrl: 'x' },
        song('ADELE', 'Hello'),
        song('Adele', 'Skyfall'),
      ],
      'Adele',
    )
    expect(t?.title).toBe('Hello')
    expect(t?.artwork).toContain('600x600bb')
  })

  it('returns null when nothing matches', () => {
    expect(pickTrack([song('Someone Else', 'Song')], 'Adele')).toBeNull()
  })
})
