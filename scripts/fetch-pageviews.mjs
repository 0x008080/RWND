#!/usr/bin/env node
// Snapshot how popular each artist is, measured by English Wikipedia pageviews,
// into src/engine/popularity.json. The engine uses it as each artist's starting
// weight, so when the answers fit several artists the famous one is guessed first.
//
//   node scripts/fetch-pageviews.mjs
//
// No API key needed. Re-run whenever artists are added or the numbers go stale.

import { readFile, writeFile } from 'node:fs/promises'

const ARTISTS_FILE = new URL('../src/engine/artists.ts', import.meta.url)
const OUT_FILE = new URL('../src/engine/popularity.json', import.meta.url)
// Wikimedia asks automated clients to identify themselves.
const USER_AGENT = 'RWND-snapshot/0.1 (https://github.com/0x008080/RWND)'
const MONTHS = 12

// artists.ts keeps one artist per line, so read names (and optional Wikipedia
// titles) straight from the source instead of needing a TypeScript loader.
async function readArtists() {
  const src = await readFile(ARTISTS_FILE, 'utf8')
  const artists = []
  for (const line of src.split('\n')) {
    const name = line.match(/\bname: (['"])(.*?)\1/)
    if (!name) continue
    const wiki = line.match(/\bwiki: (['"])(.*?)\1/)
    artists.push({ name: name[2], title: wiki ? wiki[2] : name[2] })
  }
  if (artists.length === 0) throw new Error(`No artists found in ${ARTISTS_FILE.pathname}`)
  return artists
}

async function getJson(url) {
  let res
  try {
    res = await fetch(url, { headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' } })
  } catch (err) {
    console.error(`\nCan't reach ${new URL(url).host} (${err.cause?.code ?? err.message}).`)
    console.error('If this is the dev container, its firewall blocks Wikipedia: run it from PowerShell on Windows instead.')
    process.exit(1)
  }
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`)
  return res.json()
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Map each title to the article it really lands on, following redirects, and
// flag titles that are missing or land on a disambiguation page.
async function resolveTitles(titles) {
  const resolved = new Map()
  for (let i = 0; i < titles.length; i += 50) {
    const batch = titles.slice(i, i + 50)
    const url = new URL('https://en.wikipedia.org/w/api.php')
    url.search = new URLSearchParams({
      action: 'query',
      format: 'json',
      formatversion: '2',
      redirects: '1',
      prop: 'pageprops',
      ppprop: 'disambiguation',
      titles: batch.join('|'),
    })
    const { query } = await getJson(url)
    const hop = new Map()
    for (const { from, to } of [...(query.normalized ?? []), ...(query.redirects ?? [])]) hop.set(from, to)
    const pages = new Map(query.pages.map((p) => [p.title, p]))
    for (const title of batch) {
      let t = title
      for (let n = 0; n < 5 && hop.has(t); n++) t = hop.get(t)
      const page = pages.get(t)
      if (!page || page.missing) resolved.set(title, { problem: 'no such article' })
      else if (page.pageprops && 'disambiguation' in page.pageprops)
        resolved.set(title, { problem: `"${t}" is a disambiguation page` })
      else resolved.set(title, { article: t })
    }
  }
  return resolved
}

// The last MONTHS full calendar months, as the API's YYYYMMDDHH stamps.
function window(now = new Date()) {
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 0)) // last day of last month
  const start = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() - (MONTHS - 1), 1))
  const stamp = (d) => d.toISOString().slice(0, 10).replaceAll('-', '') + '00'
  return { start: stamp(start), end: stamp(end), label: `${start.toISOString().slice(0, 7)} to ${end.toISOString().slice(0, 7)}` }
}

async function monthlyViews(article, { start, end }) {
  const title = encodeURIComponent(article.replaceAll(' ', '_'))
  const url = `https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${title}/monthly/${start}/${end}`
  const { items } = await getJson(url)
  const total = items.reduce((s, it) => s + it.views, 0)
  // Average over the whole window, so a page that only existed for part of it
  // isn't flattered by its busiest months.
  return Math.round(total / MONTHS)
}

const artists = await readArtists()
const span = window()
console.log(`Fetching ${MONTHS}-month pageviews (${span.label}) for ${artists.length} artists…`)

const resolved = await resolveTitles(artists.map((a) => a.title))
const views = {}
const problems = []
for (const { name, title } of artists) {
  const r = resolved.get(title)
  if (r.problem) {
    problems.push(`${name}: ${r.problem}. Add wiki: '<exact article title>' to its line in artists.ts.`)
    continue
  }
  try {
    views[name] = await monthlyViews(r.article, span)
    console.log(`  ${name.padEnd(24)} ${String(views[name]).padStart(10)} /month  (${r.article})`)
  } catch (err) {
    problems.push(`${name}: ${err.message}`)
  }
  await sleep(100)
}

const sorted = Object.fromEntries(Object.entries(views).sort((a, b) => b[1] - a[1]))
const out = {
  source: 'English Wikipedia pageviews, user agents only, average per month',
  window: span.label,
  fetched: new Date().toISOString().slice(0, 10),
  views: sorted,
}
await writeFile(OUT_FILE, JSON.stringify(out, null, 2) + '\n')
console.log(`\nWrote ${Object.keys(sorted).length} artists to src/engine/popularity.json`)

if (problems.length) {
  console.error(`\n${problems.length} artist(s) skipped:`)
  for (const p of problems) console.error(`  - ${p}`)
  process.exitCode = 1
}
