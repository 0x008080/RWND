// Seed data so the game is playable while the real snapshot script is built.
// It will be replaced by a generated file (MusicBrainz + Wikidata), so keep the
// shape stable and the list small. Keep one artist per line:
// scripts/fetch-pageviews.mjs reads names straight from this file.

export type Region = 'us' | 'uk' | 'canada' | 'latin' | 'korea' | 'europe' | 'other'
export type Gender = 'male' | 'female' | 'mixed'
export type Genre =
  | 'pop'
  | 'rock'
  | 'hip-hop'
  | 'rnb'
  | 'country'
  | 'electronic'
  | 'latin'
  | 'kpop'
  | 'metal'
  | 'alternative'

export type Artist = {
  name: string
  kind: 'solo' | 'group'
  // For groups: who's in it. "mixed" means men and women.
  gender: Gender
  region: Region
  // Year of the debut album (or breakout mixtape).
  debut: number
  genres: Genre[]
  // English Wikipedia article title, when it isn't just the name
  // (e.g. 'Queen (band)'). Used by scripts/fetch-pageviews.mjs.
  wiki?: string
}

export const ARTISTS: Artist[] = [
  { name: 'Taylor Swift', kind: 'solo', gender: 'female', region: 'us', debut: 2006, genres: ['pop', 'country'] },
  { name: 'Beyoncé', kind: 'solo', gender: 'female', region: 'us', debut: 2003, genres: ['pop', 'rnb'] },
  { name: 'Drake', kind: 'solo', gender: 'male', region: 'canada', debut: 2009, genres: ['hip-hop', 'rnb'], wiki: 'Drake (musician)' },
  { name: 'The Weeknd', kind: 'solo', gender: 'male', region: 'canada', debut: 2011, genres: ['rnb', 'pop'] },
  { name: 'Billie Eilish', kind: 'solo', gender: 'female', region: 'us', debut: 2019, genres: ['pop', 'alternative'] },
  { name: 'Ariana Grande', kind: 'solo', gender: 'female', region: 'us', debut: 2013, genres: ['pop', 'rnb'] },
  { name: 'Ed Sheeran', kind: 'solo', gender: 'male', region: 'uk', debut: 2011, genres: ['pop'] },
  { name: 'Adele', kind: 'solo', gender: 'female', region: 'uk', debut: 2008, genres: ['pop'] },
  { name: 'Rihanna', kind: 'solo', gender: 'female', region: 'other', debut: 2005, genres: ['pop', 'rnb'] },
  { name: 'Bruno Mars', kind: 'solo', gender: 'male', region: 'us', debut: 2010, genres: ['pop', 'rnb'] },
  { name: 'Kendrick Lamar', kind: 'solo', gender: 'male', region: 'us', debut: 2011, genres: ['hip-hop'] },
  { name: 'Eminem', kind: 'solo', gender: 'male', region: 'us', debut: 1996, genres: ['hip-hop'] },
  { name: 'Kanye West', kind: 'solo', gender: 'male', region: 'us', debut: 2004, genres: ['hip-hop'] },
  { name: 'Bad Bunny', kind: 'solo', gender: 'male', region: 'latin', debut: 2018, genres: ['latin'] },
  { name: 'Shakira', kind: 'solo', gender: 'female', region: 'latin', debut: 1991, genres: ['latin', 'pop'] },
  { name: 'Karol G', kind: 'solo', gender: 'female', region: 'latin', debut: 2017, genres: ['latin'] },
  { name: 'BTS', kind: 'group', gender: 'male', region: 'korea', debut: 2013, genres: ['kpop'] },
  { name: 'BLACKPINK', kind: 'group', gender: 'female', region: 'korea', debut: 2016, genres: ['kpop'] },
  { name: 'Coldplay', kind: 'group', gender: 'male', region: 'uk', debut: 2000, genres: ['rock', 'pop'] },
  { name: 'Queen', kind: 'group', gender: 'male', region: 'uk', debut: 1973, genres: ['rock'], wiki: 'Queen (band)' },
  { name: 'The Beatles', kind: 'group', gender: 'male', region: 'uk', debut: 1963, genres: ['rock', 'pop'] },
  { name: 'Michael Jackson', kind: 'solo', gender: 'male', region: 'us', debut: 1972, genres: ['pop'] },
  { name: 'Madonna', kind: 'solo', gender: 'female', region: 'us', debut: 1983, genres: ['pop'] },
  { name: 'Elvis Presley', kind: 'solo', gender: 'male', region: 'us', debut: 1956, genres: ['rock'] },
  { name: 'Whitney Houston', kind: 'solo', gender: 'female', region: 'us', debut: 1985, genres: ['pop', 'rnb'] },
  { name: 'Prince', kind: 'solo', gender: 'male', region: 'us', debut: 1978, genres: ['pop', 'rnb'], wiki: 'Prince (musician)' },
  { name: 'Imagine Dragons', kind: 'group', gender: 'male', region: 'us', debut: 2012, genres: ['rock', 'pop'] },
  { name: 'Arctic Monkeys', kind: 'group', gender: 'male', region: 'uk', debut: 2006, genres: ['rock', 'alternative'] },
  { name: 'Nirvana', kind: 'group', gender: 'male', region: 'us', debut: 1989, genres: ['rock', 'alternative'], wiki: 'Nirvana (band)' },
  { name: 'Metallica', kind: 'group', gender: 'male', region: 'us', debut: 1983, genres: ['metal', 'rock'] },
  { name: 'Red Hot Chili Peppers', kind: 'group', gender: 'male', region: 'us', debut: 1984, genres: ['rock'] },
  { name: 'Green Day', kind: 'group', gender: 'male', region: 'us', debut: 1990, genres: ['rock'] },
  { name: 'Oasis', kind: 'group', gender: 'male', region: 'uk', debut: 1994, genres: ['rock'], wiki: 'Oasis (band)' },
  { name: 'Radiohead', kind: 'group', gender: 'male', region: 'uk', debut: 1993, genres: ['rock', 'alternative'] },
  { name: 'Fleetwood Mac', kind: 'group', gender: 'mixed', region: 'uk', debut: 1968, genres: ['rock'] },
  { name: 'ABBA', kind: 'group', gender: 'mixed', region: 'europe', debut: 1973, genres: ['pop'] },
  { name: 'Daft Punk', kind: 'group', gender: 'male', region: 'europe', debut: 1997, genres: ['electronic'] },
  { name: 'Calvin Harris', kind: 'solo', gender: 'male', region: 'uk', debut: 2007, genres: ['electronic', 'pop'] },
  { name: 'Dua Lipa', kind: 'solo', gender: 'female', region: 'uk', debut: 2017, genres: ['pop'] },
  { name: 'Harry Styles', kind: 'solo', gender: 'male', region: 'uk', debut: 2017, genres: ['pop'] },
  { name: 'Olivia Rodrigo', kind: 'solo', gender: 'female', region: 'us', debut: 2021, genres: ['pop'] },
  { name: 'Sabrina Carpenter', kind: 'solo', gender: 'female', region: 'us', debut: 2015, genres: ['pop'] },
  { name: 'Chappell Roan', kind: 'solo', gender: 'female', region: 'us', debut: 2023, genres: ['pop'] },
  { name: 'Lady Gaga', kind: 'solo', gender: 'female', region: 'us', debut: 2008, genres: ['pop'] },
  { name: 'Justin Bieber', kind: 'solo', gender: 'male', region: 'canada', debut: 2009, genres: ['pop'] },
  { name: 'SZA', kind: 'solo', gender: 'female', region: 'us', debut: 2017, genres: ['rnb'] },
  { name: 'Frank Ocean', kind: 'solo', gender: 'male', region: 'us', debut: 2011, genres: ['rnb'] },
  { name: 'Doja Cat', kind: 'solo', gender: 'female', region: 'us', debut: 2018, genres: ['pop', 'hip-hop'] },
  { name: 'Travis Scott', kind: 'solo', gender: 'male', region: 'us', debut: 2015, genres: ['hip-hop'] },
  { name: 'Post Malone', kind: 'solo', gender: 'male', region: 'us', debut: 2016, genres: ['hip-hop', 'pop'] },
  { name: 'Morgan Wallen', kind: 'solo', gender: 'male', region: 'us', debut: 2018, genres: ['country'] },
  { name: 'Luke Combs', kind: 'solo', gender: 'male', region: 'us', debut: 2017, genres: ['country'] },
]
