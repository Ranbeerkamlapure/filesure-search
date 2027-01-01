const maxEdits = 2
const genericWords = new Set(['private', 'limited', 'pvt', 'ltd', 'india'])

// Optimal string alignment (restricted Damerau-Levenshtein).
// Each cell is the cost of matching two prefixes. A swap uses the row two steps back.
function wordDistance(a: string, b: string, minLength = b.length) {
  if (a === b) return 0
  const limit = Math.max(a.length, b.length) >= 8 ? 2 : 1
  if (a.length > b.length + limit || a.length + limit < minLength) return Infinity

  // Only nearby prefix lengths can be within the edit budget. Keep three
  // rows for swaps and stop as soon as every possible alignment is too far.
  const end = Math.min(b.length, a.length + limit)
  let older = new Array<number>(end + 1).fill(Infinity)
  let previous = older.map((_, j) => j)
  let current = older.slice()
  for (let i = 1; i <= a.length; i++) {
    const left = Math.max(1, i - limit)
    const right = Math.min(end, i + limit)
    current[left - 1] = left === 1 ? i : Infinity
    let rowBest = Infinity
    for (let j = left; j <= right; j++) {
      current[j] = Math.min(
        previous[j] + 1, // delete
        current[j - 1] + 1, // insert
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), // replace
      )
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        current[j] = Math.min(current[j], older[j - 2] + 1)
      }
      rowBest = Math.min(rowBest, current[j])
    }
    if (rowBest > limit) return Infinity
    const spare = older
    older = previous
    previous = current
    current = spare
  }
  let edits = Infinity
  for (let j = Math.max(minLength, a.length - limit); j <= end; j++) edits = Math.min(edits, previous[j])
  return edits <= limit ? edits : Infinity
}

// Each query token can cover one or more consecutive words in a stored name.
export function createTypoMatcher(term: string) {
  if (term.length < 4 || /\d/.test(term)) return () => Infinity

  const tokens = term.split(' ')
  const cache = tokens.map(() => new Map<string, number>())
  function distanceAt(i: number, candidate: string, lastWordStart: number) {
    const token = tokens[i]
    const last = i === tokens.length - 1
    if (last && i > 0 && candidate.startsWith(token)) return 0

    // For "ChandkiaTex", compare through at least "Tex" in "ChandikaTextiles".
    // Never cut the candidate short before reaching its final word.
    const minLength = last && lastWordStart > 0
      ? Math.min(candidate.length, lastWordStart + 3) : candidate.length
    const key = lastWordStart ? lastWordStart + ':' + candidate : candidate
    const saved = cache[i].get(key)
    if (saved !== undefined) return saved
    const edits = wordDistance(token, candidate, minLength)
    cache[i].set(key, edits)
    return edits
  }

  function match(parts: string[], start: number, i: number, budget: number, distinctive: boolean): number {
    const token = tokens[i]
    const remaining = tokens.length - i - 1
    let best = Infinity
    let candidate = ''
    // Leave at least one word for each remaining query token.
    for (let j = start; j < parts.length - remaining; j++) {
      const lastWordStart = candidate.length
      if (lastWordStart >= token.length + budget) break
      candidate += parts[j]
      distinctive ||= !genericWords.has(parts[j])
      if (candidate.length + budget < token.length) continue
      if (!remaining && !distinctive) continue
      const edits = distanceAt(i, candidate, lastWordStart)
      if (edits > budget || edits >= best) continue
      // Joining words costs nothing. Share the edit budget across all tokens.
      const rest = remaining ? match(parts, j + 1, i + 1, budget - edits, distinctive) : 0
      best = Math.min(best, edits + rest)
      if (best === 0) break
    }
    return best
  }

  return (name: string) => {
    if (!name || term.length > name.length + maxEdits) return Infinity
    const parts = name.split(' ')
    let best = Infinity
    for (let start = 0; start <= parts.length - tokens.length; start++) {
      best = Math.min(best, match(parts, start, 0, maxEdits, false))
    }
    return best
  }
}

// If the typed spaces were unreliable, use the directory's word boundaries.
// Each word consumes a slice of the query, allowing extra or missing letters.
export function createRespacedMatcher(letters: string) {
  if (letters.length < 4 || /\d/.test(letters)) return () => Infinity

  const cache = new Map<string, number>()
  function match(parts: string[], i: number, offset: number, budget: number, distinctive: boolean): number {
    if (offset === letters.length) return distinctive ? 0 : Infinity
    if (i === parts.length) return Infinity

    const word = parts[i]
    const end = offset + word.length
    let best = Infinity
    for (let j = Math.max(offset + 1, end - budget); j <= Math.min(letters.length, end + budget); j++) {
      const key = word + ':' + offset + ':' + j
      let cost = cache.get(key)
      if (cost === undefined) {
        cost = wordDistance(letters.slice(offset, j), word)
        cache.set(key, cost)
      }
      if (cost > budget || cost >= best) continue
      const rest = match(parts, i + 1, j, budget - cost, distinctive || !genericWords.has(word))
      best = Math.min(best, cost + rest)
    }
    return best
  }

  return (name: string) => {
    if (!name || letters.length > name.length + maxEdits) return Infinity
    const parts = name.split(' ')
    // Later starting words can only shorten the available span.
    let remaining = name.length - (parts.length - 1)
    let best = Infinity
    for (let start = 0; start < parts.length; start++) {
      if (remaining + maxEdits < letters.length) break
      best = Math.min(best, match(parts, start, 0, maxEdits, false))
      remaining -= parts[start].length
    }
    return best
  }
}
