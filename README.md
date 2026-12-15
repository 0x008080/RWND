# RWND

**Be kind, rewind.**

Think of an artist and RWND guesses who it is by asking yes/no questions. Answer with the tape-deck buttons: ▶ yes, ■ no, ❚❚ not sure, and ◀◀ to rewind your last answer.

[Play RWND](https://0x008080.github.io/RWND/)

## How it guesses

Every artist starts with the same weight. A matching answer keeps an artist's weight, and a contradicting one cuts it to 5% rather than ruling the artist out, so one wrong answer doesn't lose the game. The next question is always the one that splits the remaining weight closest to 50/50. RWND guesses once one artist holds 80% of the weight, nothing useful is left to ask, or after 20 questions.

Everything is derived from the list of moves, so rewinding just drops the last one.

The artist list in `src/engine/artists.ts` is hand-written seed data for now. It will be replaced by a snapshot generated from MusicBrainz and Last.fm.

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
