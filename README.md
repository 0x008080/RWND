# RWND

**Be kind, rewind.**

Think of an artist and RWND guesses who it is by asking yes/no questions. Answer with the tape-deck buttons: ▶ yes, ■ no, ❚❚ not sure, and ◀◀ to rewind your last answer.

[Play RWND](https://0x008080.github.io/RWND/)

## How it guesses

Every artist starts with a weight based on how popular they are, so when the answers fit several artists the famous one is guessed first. A matching answer keeps an artist's weight, and a contradicting one cuts it to 5% rather than ruling the artist out, so one wrong answer doesn't lose the game. The next question is always the one that splits the remaining weight closest to 50/50. RWND guesses once one artist holds 80% of the weight, nothing useful is left to ask, or after 20 questions.

Everything is derived from the list of moves, so rewinding just drops the last one.

The artist list in `src/engine/artists.ts` is hand-written: about 150 mainstream artists across pop, R&B, hip-hop, rock, country, electronic, Latin, K-pop and Afrobeats. Besides genre, region, gender and debut year, the questions cover a few fun traits: whether they've passed away or split up, played the Super Bowl halftime show, won Album of the Year, or act. It may later be generated from MusicBrainz and Wikidata.

### Popularity

Popularity is each artist's average monthly English Wikipedia pageviews over the last 12 months, saved in `src/engine/popularity.json`. Views are square-rooted and scaled so the top 10% of artists share the full weight, which keeps one outlier (say, a biopic year) from squashing everyone else. Nobody drops below a quarter of the full weight. That makes fame a tie-breaker: the biggest head start (4×) is much smaller than what one contradicting answer costs (20×). Until the snapshot is filled in, every artist starts even.

To refresh it (no API key needed):

```sh
npm run pageviews
```

If an artist's Wikipedia article isn't simply their name, for example `Queen (band)`, the script says so. Add `wiki: 'Exact title'` to that artist's line in `artists.ts` and re-run it.

## Development

Built with React, TypeScript and Vite. Needs Node 20.19+ or 22.12+.

```sh
npm install
npm run dev     # dev server
npm test        # engine tests: plays a full game for every artist
npm run lint
npm run build
```

Pushing to `main` deploys to GitHub Pages (`.github/workflows/deploy.yml`). One-time setup: repo Settings → Pages → Source: GitHub Actions.
