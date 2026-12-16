import { describe, expect, it } from 'vitest'
import { ARTISTS } from './artists'
import { mismatches, type Move } from './engine'
import { findArtist, searchKey, suggest } from './search'

const named = (n: string) => ARTISTS.find((a) => a.name === n)!

describe('findArtist', () => {
  it.each([
    ['beyonce', 'Beyoncé'],
    ['asap rocky', 'A$AP Rocky'],
    ['Pink', 'P!nk'],
    ['weeknd', 'The Weeknd'],
    ['  the beatles ', 'The Beatles'],
    ['tupac', '2Pac'],
    ['Biggie', 'The Notorious B.I.G.'],
    ['nsync', 'NSYNC'],
    ['rosalia', 'Rosalía'],
    ['Guns n roses', "Guns N' Roses"],
    ['ACDC', 'AC/DC'],
  ])('finds %s as %s', (text, name) => {
    expect(findArtist(ARTISTS, text)?.name).toBe(name)
  })

  it('needs the whole name', () => {
    expect(findArtist(ARTISTS, 'tay')).toBeUndefined()
    expect(findArtist(ARTISTS, 'Mitski')).toBeUndefined()
    expect(findArtist(ARTISTS, '   ')).toBeUndefined()
  })

  it('every artist has a distinct search key', () => {
    const ks = ARTISTS.map((a) => searchKey(a.name))
    expect(new Set(ks).size).toBe(ks.length)
  })
})

describe('suggest', () => {
  it('puts prefix matches first', () => {
    const names = suggest(ARTISTS, 'ta').map((a) => a.name)
    expect(names[0]).toBe('Taylor Swift')
    expect(names.every((n) => searchKey(n).includes('ta'))).toBe(true)
  })
  it('caps the list and ignores empty text', () => {
    expect(suggest(ARTISTS, 'e').length).toBeLessThanOrEqual(5)
    expect(suggest(ARTISTS, '')).toEqual([])
  })
})

describe('mismatches', () => {
  const history: Move[] = [
    { type: 'answer', questionId: 'group', answer: 'yes' }, // Adele: wrong
    { type: 'answer', questionId: 'female', answer: 'yes' }, // right
    { type: 'answer', questionId: 'region-uk', answer: 'unsure' }, // never counts
    { type: 'answer', questionId: 'aoty', answer: 'no' }, // wrong
    { type: 'reject', artist: 'Dua Lipa' },
  ]
  it('lists only the answers that contradict the artist', () => {
    expect(mismatches(named('Adele'), history).map((m) => [m.question.id, m.answer])).toEqual([
      ['group', 'yes'],
      ['aoty', 'no'],
    ])
  })
  it('is empty when every answer fits', () => {
    expect(mismatches(named('Spice Girls'), history)).toEqual([])
  })
})
