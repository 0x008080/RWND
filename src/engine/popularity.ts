// Starting weights from the popularity snapshot (scripts/fetch-pageviews.mjs).
//
// Pageviews span orders of magnitude, so they're squashed: square root, scaled
// so the artist at the TOP_PERCENTILE gets 1 (everyone above is capped at 1), and
// floored at PRIOR_FLOOR. Scaling to a percentile rather than the top artist
// means one outlier (a biopic, a scandal) can't flatten everyone else. Fame stays
// a tie-breaker. The biggest head start (1 / PRIOR_FLOOR = 4×) is still far
// smaller than what one contradicting answer costs (1 / MISMATCH = 20×).

import type { Artist } from './artists'
import snapshot from './popularity.json'

export const PRIOR_FLOOR = 0.25
export const TOP_PERCENTILE = 0.9

export function priorWeights(artists: Artist[], views: Record<string, number> = snapshot.views): number[] {
  const known = artists.map((a) => views[a.name]).filter((v): v is number => v > 0)
  if (known.length === 0) return artists.map(() => 1)
  const sorted = [...known].sort((a, b) => a - b)
  const top = sorted[Math.floor(TOP_PERCENTILE * (sorted.length - 1))]
  // Artists missing from the snapshot (added since it was taken) count as typical.
  const median = sorted[Math.floor(sorted.length / 2)]
  return artists.map((a) => {
    const v = views[a.name] > 0 ? views[a.name] : median
    return Math.min(1, Math.max(PRIOR_FLOOR, Math.sqrt(v / top)))
  })
}
