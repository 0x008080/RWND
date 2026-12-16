import type { Artist, Genre, Region } from './artists'

export type Question = {
  id: string
  text: string
  test: (a: Artist) => boolean
}

const region = (r: Region, text: string): Question => ({ id: `region-${r}`, text, test: (a) => a.region === r })
const genre = (g: Genre, text: string): Question => ({ id: `genre-${g}`, text, test: (a) => a.genres.includes(g) })
const before = (year: number): Question => ({
  id: `debut-before-${year}`,
  text: `Did they release their first album before ${year}?`,
  test: (a) => a.debut < year,
})

export const QUESTIONS: Question[] = [
  { id: 'group', text: 'Is it a band or a group?', test: (a) => a.kind === 'group' },
  { id: 'female', text: 'Is it a woman, or an all-female group?', test: (a) => a.gender === 'female' },
  { id: 'male', text: 'Is it a man, or an all-male group?', test: (a) => a.gender === 'male' },
  { id: 'mixed', text: 'Is it a group of both men and women?', test: (a) => a.gender === 'mixed' },

  region('us', 'Are they from the United States?'),
  region('uk', 'Are they from the UK?'),
  region('canada', 'Are they from Canada?'),
  region('latin', 'Are they from Latin America or Puerto Rico?'),
  region('korea', 'Are they from South Korea?'),
  region('europe', 'Are they from Europe, outside the UK?'),
  region('africa', 'Are they from Africa?'),
  region('australia', 'Are they from Australia or New Zealand?'),

  before(1970),
  before(1980),
  before(1990),
  before(2000),
  before(2005),
  before(2010),
  before(2015),
  before(2020),

  genre('pop', 'Would you call them pop?'),
  genre('rock', 'Are they a rock act?'),
  genre('hip-hop', 'Do they rap?'),
  genre('rnb', 'Do they make R&B?'),
  genre('country', 'Do they make country music?'),
  genre('electronic', 'Is it electronic or dance music?'),
  genre('latin', 'Do they make reggaeton or Latin pop?'),
  genre('kpop', 'Is it K-pop?'),
  genre('metal', 'Are they metal?'),
  genre('alternative', 'Would you call them alternative or indie?'),
  genre('afrobeats', 'Is it Afrobeats?'),
  genre('reggae', 'Is it reggae?'),

  { id: 'died', text: 'Have they passed away?', test: (a) => a.died === true },
  { id: 'split-up', text: 'Has the group split up for good?', test: (a) => a.splitUp === true },
  { id: 'halftime', text: 'Have they played the Super Bowl halftime show?', test: (a) => a.halftime === true },
  { id: 'aoty', text: 'Have they won the Grammy for Album of the Year?', test: (a) => a.aoty === true },
  { id: 'actor', text: 'Are they known for acting too?', test: (a) => a.actor === true },
]

export const QUESTIONS_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]))
