// Hand-written artist data. It may later be replaced by a generated snapshot
// (MusicBrainz + Wikidata), so keep the shape stable. Keep one artist per line:
// scripts/fetch-pageviews.mjs reads names straight from this file.

export type Region = 'us' | 'uk' | 'canada' | 'latin' | 'korea' | 'europe' | 'africa' | 'australia' | 'other'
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
  | 'afrobeats'
  | 'reggae'

export type Artist = {
  name: string
  kind: 'solo' | 'group'
  // For groups: who's in it. "mixed" means men and women.
  gender: Gender
  // Where they're from. 'europe' is Europe outside the UK (Ireland included),
  // 'australia' includes New Zealand. K-pop idols count as 'korea'.
  region: Region
  // Year of the first album (or breakout mixtape/EP).
  debut: number
  genres: Genre[]
  // Traits, left out when false.
  died?: true // solo artists who have passed away
  splitUp?: true // groups that have broken up for good
  halftime?: true // played the Super Bowl halftime show, headlining or as a guest
  aoty?: true // won the Grammy for Album of the Year as the lead artist
  actor?: true // has a real acting career, film or TV
  // Other names players might type on the stumped screen.
  aka?: string[]
  // English Wikipedia article title, when it isn't just the name
  // (e.g. 'Queen (band)'). Used by scripts/fetch-pageviews.mjs.
  wiki?: string
}

export const ARTISTS: Artist[] = [
  // Pop
  { name: 'Taylor Swift', kind: 'solo', gender: 'female', region: 'us', debut: 2006, genres: ['pop', 'country'], aoty: true },
  { name: 'Beyoncé', kind: 'solo', gender: 'female', region: 'us', debut: 2003, genres: ['pop', 'rnb'], halftime: true, aoty: true, actor: true },
  { name: 'Ariana Grande', kind: 'solo', gender: 'female', region: 'us', debut: 2013, genres: ['pop', 'rnb'], actor: true },
  { name: 'Billie Eilish', kind: 'solo', gender: 'female', region: 'us', debut: 2019, genres: ['pop', 'alternative'], aoty: true },
  { name: 'Ed Sheeran', kind: 'solo', gender: 'male', region: 'uk', debut: 2011, genres: ['pop'] },
  { name: 'Adele', kind: 'solo', gender: 'female', region: 'uk', debut: 2008, genres: ['pop'], aoty: true },
  { name: 'Rihanna', kind: 'solo', gender: 'female', region: 'other', debut: 2005, genres: ['pop', 'rnb'], halftime: true, actor: true },
  { name: 'Bruno Mars', kind: 'solo', gender: 'male', region: 'us', debut: 2010, genres: ['pop', 'rnb'], halftime: true, aoty: true },
  { name: 'Michael Jackson', kind: 'solo', gender: 'male', region: 'us', debut: 1972, genres: ['pop'], died: true, halftime: true, aoty: true, actor: true },
  { name: 'Madonna', kind: 'solo', gender: 'female', region: 'us', debut: 1983, genres: ['pop'], halftime: true, actor: true },
  { name: 'Whitney Houston', kind: 'solo', gender: 'female', region: 'us', debut: 1985, genres: ['pop', 'rnb'], died: true, aoty: true, actor: true },
  { name: 'Prince', kind: 'solo', gender: 'male', region: 'us', debut: 1978, genres: ['pop', 'rnb'], died: true, halftime: true, actor: true, wiki: 'Prince (musician)' },
  { name: 'Dua Lipa', kind: 'solo', gender: 'female', region: 'uk', debut: 2017, genres: ['pop'] },
  { name: 'Harry Styles', kind: 'solo', gender: 'male', region: 'uk', debut: 2017, genres: ['pop'], aoty: true, actor: true },
  { name: 'Olivia Rodrigo', kind: 'solo', gender: 'female', region: 'us', debut: 2021, genres: ['pop'], actor: true },
  { name: 'Sabrina Carpenter', kind: 'solo', gender: 'female', region: 'us', debut: 2015, genres: ['pop'], actor: true },
  { name: 'Chappell Roan', kind: 'solo', gender: 'female', region: 'us', debut: 2023, genres: ['pop'] },
  { name: 'Lady Gaga', kind: 'solo', gender: 'female', region: 'us', debut: 2008, genres: ['pop'], halftime: true, actor: true },
  { name: 'Justin Bieber', kind: 'solo', gender: 'male', region: 'canada', debut: 2009, genres: ['pop'] },
  { name: 'Charli XCX', kind: 'solo', gender: 'female', region: 'uk', debut: 2013, genres: ['pop', 'electronic'] },
  { name: 'Kim Petras', kind: 'solo', gender: 'female', region: 'europe', debut: 2019, genres: ['pop'] },
  { name: 'Cyndi Lauper', kind: 'solo', gender: 'female', region: 'us', debut: 1983, genres: ['pop'] },
  { name: 'Janet Jackson', kind: 'solo', gender: 'female', region: 'us', debut: 1982, genres: ['pop', 'rnb'], halftime: true, actor: true },
  { name: 'Cher', kind: 'solo', gender: 'female', region: 'us', debut: 1965, genres: ['pop'], actor: true },
  { name: 'George Michael', kind: 'solo', gender: 'male', region: 'uk', debut: 1987, genres: ['pop'], died: true, aoty: true },
  { name: 'Phil Collins', kind: 'solo', gender: 'male', region: 'uk', debut: 1981, genres: ['pop', 'rock'], halftime: true, aoty: true },
  { name: 'Elton John', kind: 'solo', gender: 'male', region: 'uk', debut: 1969, genres: ['pop', 'rock'] },
  { name: 'Billy Joel', kind: 'solo', gender: 'male', region: 'us', debut: 1971, genres: ['pop', 'rock'], aoty: true },
  { name: 'Stevie Wonder', kind: 'solo', gender: 'male', region: 'us', debut: 1962, genres: ['pop', 'rnb'], halftime: true, aoty: true },
  { name: 'Bee Gees', kind: 'group', gender: 'male', region: 'uk', debut: 1965, genres: ['pop'], splitUp: true, aoty: true },
  { name: 'ABBA', kind: 'group', gender: 'mixed', region: 'europe', debut: 1973, genres: ['pop'] },
  { name: 'Mariah Carey', kind: 'solo', gender: 'female', region: 'us', debut: 1990, genres: ['pop', 'rnb'] },
  { name: 'Celine Dion', kind: 'solo', gender: 'female', region: 'canada', debut: 1981, genres: ['pop'], aoty: true },
  { name: 'Britney Spears', kind: 'solo', gender: 'female', region: 'us', debut: 1999, genres: ['pop'], halftime: true },
  { name: 'Christina Aguilera', kind: 'solo', gender: 'female', region: 'us', debut: 1999, genres: ['pop'], halftime: true, actor: true },
  { name: 'Justin Timberlake', kind: 'solo', gender: 'male', region: 'us', debut: 2002, genres: ['pop'], halftime: true, actor: true },
  { name: 'NSYNC', kind: 'group', gender: 'male', region: 'us', debut: 1997, genres: ['pop'], splitUp: true, halftime: true, aka: ['*NSYNC', 'N Sync'] },
  { name: 'Backstreet Boys', kind: 'group', gender: 'male', region: 'us', debut: 1996, genres: ['pop'] },
  { name: 'Spice Girls', kind: 'group', gender: 'female', region: 'uk', debut: 1996, genres: ['pop'], splitUp: true },
  { name: 'One Direction', kind: 'group', gender: 'male', region: 'uk', debut: 2011, genres: ['pop'], splitUp: true },
  { name: 'Katy Perry', kind: 'solo', gender: 'female', region: 'us', debut: 2008, genres: ['pop'], halftime: true },
  { name: 'P!nk', kind: 'solo', gender: 'female', region: 'us', debut: 2000, genres: ['pop', 'rock'], wiki: 'Pink (singer)' },
  { name: 'Miley Cyrus', kind: 'solo', gender: 'female', region: 'us', debut: 2007, genres: ['pop'], actor: true },
  { name: 'Selena Gomez', kind: 'solo', gender: 'female', region: 'us', debut: 2009, genres: ['pop'], actor: true },
  { name: 'Lana Del Rey', kind: 'solo', gender: 'female', region: 'us', debut: 2012, genres: ['pop', 'alternative'] },
  { name: 'Shawn Mendes', kind: 'solo', gender: 'male', region: 'canada', debut: 2015, genres: ['pop'] },
  { name: 'Maroon 5', kind: 'group', gender: 'male', region: 'us', debut: 2002, genres: ['pop', 'rock'], halftime: true },
  { name: 'Lorde', kind: 'solo', gender: 'female', region: 'australia', debut: 2013, genres: ['pop', 'alternative'] },
  { name: 'Sia', kind: 'solo', gender: 'female', region: 'australia', debut: 1997, genres: ['pop'] },
  { name: 'Kylie Minogue', kind: 'solo', gender: 'female', region: 'australia', debut: 1988, genres: ['pop', 'electronic'], actor: true },

  // R&B
  { name: 'The Weeknd', kind: 'solo', gender: 'male', region: 'canada', debut: 2011, genres: ['rnb', 'pop'], halftime: true, actor: true },
  { name: 'SZA', kind: 'solo', gender: 'female', region: 'us', debut: 2017, genres: ['rnb'], halftime: true },
  { name: 'Frank Ocean', kind: 'solo', gender: 'male', region: 'us', debut: 2011, genres: ['rnb'] },
  { name: 'FKA twigs', kind: 'solo', gender: 'female', region: 'uk', debut: 2014, genres: ['rnb', 'electronic', 'alternative'], actor: true },
  { name: 'Usher', kind: 'solo', gender: 'male', region: 'us', debut: 1994, genres: ['rnb', 'pop'], halftime: true, wiki: 'Usher (musician)' },
  { name: 'Alicia Keys', kind: 'solo', gender: 'female', region: 'us', debut: 2001, genres: ['rnb'], halftime: true },
  { name: "Destiny's Child", kind: 'group', gender: 'female', region: 'us', debut: 1998, genres: ['rnb', 'pop'], splitUp: true, halftime: true },
  { name: 'Amy Winehouse', kind: 'solo', gender: 'female', region: 'uk', debut: 2003, genres: ['rnb'], died: true },

  // Hip-hop
  { name: 'Drake', kind: 'solo', gender: 'male', region: 'canada', debut: 2009, genres: ['hip-hop', 'rnb'], actor: true, wiki: 'Drake (musician)' },
  { name: 'Kendrick Lamar', kind: 'solo', gender: 'male', region: 'us', debut: 2011, genres: ['hip-hop'], halftime: true },
  { name: 'Eminem', kind: 'solo', gender: 'male', region: 'us', debut: 1996, genres: ['hip-hop'], halftime: true, actor: true },
  { name: 'Kanye West', kind: 'solo', gender: 'male', region: 'us', debut: 2004, genres: ['hip-hop'], aka: ['Ye'] },
  { name: 'Doja Cat', kind: 'solo', gender: 'female', region: 'us', debut: 2018, genres: ['pop', 'hip-hop'] },
  { name: 'Travis Scott', kind: 'solo', gender: 'male', region: 'us', debut: 2015, genres: ['hip-hop'], halftime: true },
  { name: 'Post Malone', kind: 'solo', gender: 'male', region: 'us', debut: 2016, genres: ['hip-hop', 'pop'] },
  { name: 'A$AP Rocky', kind: 'solo', gender: 'male', region: 'us', debut: 2011, genres: ['hip-hop'], actor: true },
  { name: 'Central Cee', kind: 'solo', gender: 'male', region: 'uk', debut: 2021, genres: ['hip-hop'] },
  { name: 'Skepta', kind: 'solo', gender: 'male', region: 'uk', debut: 2006, genres: ['hip-hop'] },
  { name: 'Jay-Z', kind: 'solo', gender: 'male', region: 'us', debut: 1996, genres: ['hip-hop'] },
  { name: 'Nicki Minaj', kind: 'solo', gender: 'female', region: 'us', debut: 2010, genres: ['hip-hop', 'pop'], halftime: true },
  { name: 'Cardi B', kind: 'solo', gender: 'female', region: 'us', debut: 2018, genres: ['hip-hop'] },
  { name: 'Megan Thee Stallion', kind: 'solo', gender: 'female', region: 'us', debut: 2019, genres: ['hip-hop'] },
  { name: 'Missy Elliott', kind: 'solo', gender: 'female', region: 'us', debut: 1997, genres: ['hip-hop'], halftime: true },
  { name: 'Lauryn Hill', kind: 'solo', gender: 'female', region: 'us', debut: 1998, genres: ['hip-hop', 'rnb'], aoty: true },
  { name: '2Pac', kind: 'solo', gender: 'male', region: 'us', debut: 1991, genres: ['hip-hop'], died: true, actor: true, wiki: 'Tupac Shakur', aka: ['Tupac', 'Tupac Shakur'] },
  { name: 'The Notorious B.I.G.', kind: 'solo', gender: 'male', region: 'us', debut: 1994, genres: ['hip-hop'], died: true, aka: ['Biggie', 'Biggie Smalls'] },
  { name: 'Snoop Dogg', kind: 'solo', gender: 'male', region: 'us', debut: 1993, genres: ['hip-hop'], halftime: true, actor: true },
  { name: 'Dr. Dre', kind: 'solo', gender: 'male', region: 'us', debut: 1992, genres: ['hip-hop'], halftime: true },
  { name: 'Lil Wayne', kind: 'solo', gender: 'male', region: 'us', debut: 1999, genres: ['hip-hop'] },
  { name: 'J. Cole', kind: 'solo', gender: 'male', region: 'us', debut: 2011, genres: ['hip-hop'] },
  { name: 'Tyler, the Creator', kind: 'solo', gender: 'male', region: 'us', debut: 2009, genres: ['hip-hop', 'alternative'] },
  { name: 'Childish Gambino', kind: 'solo', gender: 'male', region: 'us', debut: 2011, genres: ['hip-hop', 'rnb'], actor: true, aka: ['Donald Glover'] },
  { name: 'Lil Nas X', kind: 'solo', gender: 'male', region: 'us', debut: 2019, genres: ['hip-hop', 'pop'] },
  { name: 'OutKast', kind: 'group', gender: 'male', region: 'us', debut: 1994, genres: ['hip-hop'], splitUp: true, aoty: true },
  { name: 'Black Eyed Peas', kind: 'group', gender: 'mixed', region: 'us', debut: 1998, genres: ['hip-hop', 'pop'], halftime: true },

  // Rock and metal
  { name: 'Coldplay', kind: 'group', gender: 'male', region: 'uk', debut: 2000, genres: ['rock', 'pop'], halftime: true },
  { name: 'Queen', kind: 'group', gender: 'male', region: 'uk', debut: 1973, genres: ['rock'], wiki: 'Queen (band)' },
  { name: 'The Beatles', kind: 'group', gender: 'male', region: 'uk', debut: 1963, genres: ['rock', 'pop'], splitUp: true, aoty: true },
  { name: 'Elvis Presley', kind: 'solo', gender: 'male', region: 'us', debut: 1956, genres: ['rock'], died: true, actor: true },
  { name: 'Imagine Dragons', kind: 'group', gender: 'male', region: 'us', debut: 2012, genres: ['rock', 'pop'] },
  { name: 'Arctic Monkeys', kind: 'group', gender: 'male', region: 'uk', debut: 2006, genres: ['rock', 'alternative'] },
  { name: 'Nirvana', kind: 'group', gender: 'male', region: 'us', debut: 1989, genres: ['rock', 'alternative'], splitUp: true, wiki: 'Nirvana (band)' },
  { name: 'Metallica', kind: 'group', gender: 'male', region: 'us', debut: 1983, genres: ['metal', 'rock'] },
  { name: 'Red Hot Chili Peppers', kind: 'group', gender: 'male', region: 'us', debut: 1984, genres: ['rock'], halftime: true },
  { name: 'Green Day', kind: 'group', gender: 'male', region: 'us', debut: 1990, genres: ['rock'] },
  { name: 'Oasis', kind: 'group', gender: 'male', region: 'uk', debut: 1994, genres: ['rock'], wiki: 'Oasis (band)' },
  { name: 'Radiohead', kind: 'group', gender: 'male', region: 'uk', debut: 1993, genres: ['rock', 'alternative'] },
  { name: 'Fleetwood Mac', kind: 'group', gender: 'mixed', region: 'uk', debut: 1968, genres: ['rock'], splitUp: true, aoty: true },
  { name: 'Bon Jovi', kind: 'group', gender: 'male', region: 'us', debut: 1984, genres: ['rock'] },
  { name: 'Duran Duran', kind: 'group', gender: 'male', region: 'uk', debut: 1981, genres: ['pop', 'rock'] },
  { name: "Guns N' Roses", kind: 'group', gender: 'male', region: 'us', debut: 1987, genres: ['rock'] },
  { name: 'Bruce Springsteen', kind: 'solo', gender: 'male', region: 'us', debut: 1973, genres: ['rock'], halftime: true },
  { name: 'Tina Turner', kind: 'solo', gender: 'female', region: 'us', debut: 1961, genres: ['rock', 'pop', 'rnb'], died: true, actor: true },
  { name: 'David Bowie', kind: 'solo', gender: 'male', region: 'uk', debut: 1967, genres: ['rock'], died: true, actor: true },
  { name: 'The Rolling Stones', kind: 'group', gender: 'male', region: 'uk', debut: 1964, genres: ['rock'], halftime: true },
  { name: 'Led Zeppelin', kind: 'group', gender: 'male', region: 'uk', debut: 1969, genres: ['rock'], splitUp: true },
  { name: 'Pink Floyd', kind: 'group', gender: 'male', region: 'uk', debut: 1967, genres: ['rock'], splitUp: true },
  { name: 'U2', kind: 'group', gender: 'male', region: 'europe', debut: 1980, genres: ['rock'], halftime: true, aoty: true },
  { name: 'AC/DC', kind: 'group', gender: 'male', region: 'australia', debut: 1975, genres: ['rock', 'metal'] },
  { name: 'Iron Maiden', kind: 'group', gender: 'male', region: 'uk', debut: 1980, genres: ['metal'] },
  { name: 'Black Sabbath', kind: 'group', gender: 'male', region: 'uk', debut: 1970, genres: ['metal', 'rock'], splitUp: true },
  { name: 'The Cure', kind: 'group', gender: 'male', region: 'uk', debut: 1979, genres: ['rock', 'alternative'] },
  { name: 'The Killers', kind: 'group', gender: 'male', region: 'us', debut: 2004, genres: ['rock', 'alternative'] },
  { name: 'Foo Fighters', kind: 'group', gender: 'male', region: 'us', debut: 1995, genres: ['rock'] },
  { name: 'My Chemical Romance', kind: 'group', gender: 'male', region: 'us', debut: 2002, genres: ['rock', 'alternative'] },
  { name: 'Paramore', kind: 'group', gender: 'mixed', region: 'us', debut: 2005, genres: ['rock', 'alternative'] },
  { name: 'No Doubt', kind: 'group', gender: 'mixed', region: 'us', debut: 1992, genres: ['rock', 'pop'], halftime: true },
  { name: 'The White Stripes', kind: 'group', gender: 'mixed', region: 'us', debut: 1999, genres: ['rock', 'alternative'], splitUp: true },
  { name: 'Avril Lavigne', kind: 'solo', gender: 'female', region: 'canada', debut: 2002, genres: ['pop', 'rock'] },
  { name: 'Hozier', kind: 'solo', gender: 'male', region: 'europe', debut: 2014, genres: ['alternative', 'rock'], wiki: 'Hozier (musician)' },

  // Country
  { name: 'Morgan Wallen', kind: 'solo', gender: 'male', region: 'us', debut: 2018, genres: ['country'] },
  { name: 'Luke Combs', kind: 'solo', gender: 'male', region: 'us', debut: 2017, genres: ['country'] },
  { name: 'Zach Bryan', kind: 'solo', gender: 'male', region: 'us', debut: 2019, genres: ['country'] },
  { name: 'Dolly Parton', kind: 'solo', gender: 'female', region: 'us', debut: 1967, genres: ['country'], actor: true },
  { name: 'Johnny Cash', kind: 'solo', gender: 'male', region: 'us', debut: 1957, genres: ['country'], died: true },
  { name: 'Garth Brooks', kind: 'solo', gender: 'male', region: 'us', debut: 1989, genres: ['country'] },
  { name: 'Shania Twain', kind: 'solo', gender: 'female', region: 'canada', debut: 1993, genres: ['country', 'pop'], halftime: true },
  { name: 'Kacey Musgraves', kind: 'solo', gender: 'female', region: 'us', debut: 2013, genres: ['country'], aoty: true },

  // Electronic
  { name: 'Daft Punk', kind: 'group', gender: 'male', region: 'europe', debut: 1997, genres: ['electronic'], splitUp: true, aoty: true },
  { name: 'Calvin Harris', kind: 'solo', gender: 'male', region: 'uk', debut: 2007, genres: ['electronic', 'pop'] },
  { name: 'SOPHIE', kind: 'solo', gender: 'female', region: 'uk', debut: 2018, genres: ['electronic'], died: true, wiki: 'Sophie (musician)' },
  { name: 'Channel Tres', kind: 'solo', gender: 'male', region: 'us', debut: 2018, genres: ['electronic', 'hip-hop'] },
  { name: 'Avicii', kind: 'solo', gender: 'male', region: 'europe', debut: 2013, genres: ['electronic'], died: true },
  { name: 'David Guetta', kind: 'solo', gender: 'male', region: 'europe', debut: 2002, genres: ['electronic', 'pop'] },
  { name: 'Marshmello', kind: 'solo', gender: 'male', region: 'us', debut: 2016, genres: ['electronic'] },
  { name: 'The Chainsmokers', kind: 'group', gender: 'male', region: 'us', debut: 2017, genres: ['electronic', 'pop'] },

  // Latin
  { name: 'Bad Bunny', kind: 'solo', gender: 'male', region: 'latin', debut: 2018, genres: ['latin'], halftime: true, aoty: true, actor: true },
  { name: 'Shakira', kind: 'solo', gender: 'female', region: 'latin', debut: 1991, genres: ['latin', 'pop'], halftime: true },
  { name: 'Karol G', kind: 'solo', gender: 'female', region: 'latin', debut: 2017, genres: ['latin'] },
  { name: 'J Balvin', kind: 'solo', gender: 'male', region: 'latin', debut: 2009, genres: ['latin'], halftime: true },
  { name: 'Daddy Yankee', kind: 'solo', gender: 'male', region: 'latin', debut: 1995, genres: ['latin'] },
  { name: 'Peso Pluma', kind: 'solo', gender: 'male', region: 'latin', debut: 2020, genres: ['latin'] },
  { name: 'Ricky Martin', kind: 'solo', gender: 'male', region: 'latin', debut: 1991, genres: ['latin', 'pop'] },
  { name: 'Rosalía', kind: 'solo', gender: 'female', region: 'europe', debut: 2017, genres: ['latin', 'pop'] },
  { name: 'Jennifer Lopez', kind: 'solo', gender: 'female', region: 'us', debut: 1999, genres: ['pop', 'latin'], halftime: true, actor: true },

  // K-pop
  { name: 'BTS', kind: 'group', gender: 'male', region: 'korea', debut: 2013, genres: ['kpop'] },
  { name: 'BLACKPINK', kind: 'group', gender: 'female', region: 'korea', debut: 2016, genres: ['kpop'] },
  { name: 'Twice', kind: 'group', gender: 'female', region: 'korea', debut: 2015, genres: ['kpop'] },
  { name: 'Stray Kids', kind: 'group', gender: 'male', region: 'korea', debut: 2018, genres: ['kpop'] },
  { name: 'PSY', kind: 'solo', gender: 'male', region: 'korea', debut: 2001, genres: ['kpop'] },
  { name: 'Rosé', kind: 'solo', gender: 'female', region: 'korea', debut: 2021, genres: ['kpop', 'pop'], wiki: 'Rosé (singer)' },

  // Afrobeats and reggae
  { name: 'Burna Boy', kind: 'solo', gender: 'male', region: 'africa', debut: 2013, genres: ['afrobeats'] },
  { name: 'Wizkid', kind: 'solo', gender: 'male', region: 'africa', debut: 2011, genres: ['afrobeats'] },
  { name: 'Tems', kind: 'solo', gender: 'female', region: 'africa', debut: 2020, genres: ['afrobeats', 'rnb'] },
  { name: 'Tyla', kind: 'solo', gender: 'female', region: 'africa', debut: 2024, genres: ['afrobeats', 'pop'] },
  { name: 'Bob Marley', kind: 'solo', gender: 'male', region: 'other', debut: 1965, genres: ['reggae'], died: true },
]
