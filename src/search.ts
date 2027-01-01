import type { Company } from './companies'
import { createRespacedMatcher, createTypoMatcher } from './fuzzy'

export const maxQueryLength = 100
// All CINs in this directory follow the same sequence of letters and digits.
const cinPattern = /^[a-z]\d{5}[a-z]{2}\d{4}[a-z]{3}\d{6}$/i

export function findByCin(companies: readonly Company[], query: string) {
  const cin = query.trim().toUpperCase()
  return companies.find(company => company.company_number.toUpperCase() === cin)
}

function expandSuffix(words: string, isQuery: boolean) {
  // Punctuation has become spaces. Rejoin dotted initials only at the ending.
  words = words.replace(/l ?t ?d$/, 'ltd')
  if (isQuery) {
    words = words.replace(/ p ?v$/, ' pvt').replace(/ l ?t$/, ' ltd')
  }

  // "P." and "(P)" must be separate words before Ltd/Limited. Keep the P in "Deep Ltd".
  const privateEnding = /(?:p ?v ?t ?|private ?|\bp )(l[a-z]*)$/
  words = words.replace(privateEnding, (ending, last) => {
    const complete = last === 'ltd' || last === 'limited'
    const typing = isQuery && ('ltd'.startsWith(last) || 'limited'.startsWith(last))
    return complete || typing ? 'private limited' : ending
  })

  // Separate joined forms such as "FoodsPrivateLtd" and accept "Pvt" by itself.
  const privateSuffix = / ?(?:p ?v ?t|private)(?: limited)?$/
  if (privateSuffix.test(words)) return words.replace(privateSuffix, ' private limited').trimStart()
  return words.replace(/ ?(?:ltd|limited)$/, ' limited').trimStart()
}

function normaliseName(value: string, isQuery = false) {
  // Keep the original spelling for ranking, even when abbreviations share a key.
  const literal = value.trim().replace(/\s+/g, ' ').toLowerCase()
  const words = literal.replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim()
  const compact = words.replaceAll(' ', '')
  const expanded = expandSuffix(words, isQuery)
  const suffix = expanded.endsWith('private limited') ? 'private limited'
    : expanded.endsWith('limited') ? 'limited' : ''
  const key = expanded === words ? compact : expanded.replaceAll(' ', '')

  // Both compact spellings share the same business name before the legal ending.
  const business = suffix ? expanded.slice(0, -suffix.length).trimEnd() : words
  const businessLength = suffix ? business.replaceAll(' ', '').length : compact.length
  const lastWord = business.slice(business.lastIndexOf(' ') + 1)
  const lastWordStart = businessLength - lastWord.length
  return { source: value, literal, words, compact, expanded, key, suffix, business, businessLength, lastWordStart }
}

type NormalisedName = ReturnType<typeof normaliseName>

// Reuse the directory's names between keystrokes. User queries are never cached.
const directoryNames = new WeakMap<Company, { name: NormalisedName; former: NormalisedName }>()
function namesFor(company: Company) {
  const saved = directoryNames.get(company)
  if (saved && saved.name.source === company.name && saved.former.source === company.old_name) return saved
  const names = { name: normaliseName(company.name), former: normaliseName(company.old_name) }
  directoryNames.set(company, names)
  return names
}

function matchesFragment(name: NormalisedName, term: NormalisedName) {
  // "Deep Ltd" and "Dee (P) Ltd" have the same compact spelling but different legal forms.
  if (term.suffix && name.suffix && term.suffix !== name.suffix) return false
  // When only a legal ending is supplied, "Ltd" and "Pvt" select distinct groups.
  if (term.suffix && term.expanded === term.suffix) return name.suffix === term.suffix
  if (!name.business) return false
  // Short joins inside a name create noise, e.g. "tel" in "Private Limited".
  // Still allow joined initials at the start, e.g. "AB" for "A-B Telecom".
  if (term.compact.length < 5) {
    return name.business.includes(term.words) || name.compact.startsWith(term.compact)
  }

  // Fragments can span business words freely. If they reach into the suffix,
  // require the final business word in full, e.g. "FoodsPvt" or "LogisticsPri".
  function contains(text: string, fragment: string) {
    const start = text.indexOf(fragment)
    return start >= 0 && (start + fragment.length <= name.businessLength || start <= name.lastWordStart)
  }
  return contains(name.compact, term.compact) || contains(name.key, term.key)
}

function createNameDistance(term: NormalisedName, distance: (name: string) => number) {
  return (name: NormalisedName) => {
    const full = distance(name.expanded)
    // A recognised private ending is already in the same form on both sides.
    if (!name.suffix || term.suffix === 'private limited' || full <= 1) return full

    // A typo can prevent expansion ("Ptv Ltd" becomes "ptv limited").
    // Compare whole names so the ending and the base share the same edit budget.
    const base = name.expanded.slice(0, -name.suffix.length)
    if (name.suffix === 'limited') return Math.min(full, distance(base + 'ltd'))
    return Math.min(full, distance(base + 'pvt limited'), distance(base + 'private ltd'), distance(base + 'pvt ltd'))
  }
}

export type SearchResult = Company & { matchedFormerName?: boolean; editDistance?: number }

export type QueryIssue = 'tooLong' | 'symbols' | 'cinLength' | 'cinCharacters' | 'cinFormat'
type DirectorySearch =
  | { kind: 'browse' | 'name' | 'cin'; results: readonly SearchResult[] }
  | { kind: 'invalid'; issue: QueryIssue; results: [] }

function invalid(issue: QueryIssue): DirectorySearch {
  return { kind: 'invalid', issue, results: [] }
}

export function searchDirectory(companies: readonly Company[], query: string): DirectorySearch {
  const text = query.trim()
  if (!text) return { kind: 'browse', results: companies }
  if (text.length > maxQueryLength) return invalid('tooLong')
  if (!/[\p{L}\p{N}]/u.test(text)) return invalid('symbols')

  // Check identifiers before name punctuation is removed. Never guess a CIN.
  const looksLikeCin = /^[a-z]?\d+$/i.test(text) || /^[ul]\d/i.test(text) ||
    (text.match(/\d/g)?.length ?? 0) >= 5
  if (looksLikeCin) {
    if (/[^a-z0-9]/i.test(text)) return invalid('cinCharacters')
    if (text.length !== 21) return invalid('cinLength')
    if (!cinPattern.test(text)) return invalid('cinFormat')
    const company = findByCin(companies, text)
    return { kind: 'cin', results: company ? [company] : [] }
  }

  return { kind: 'name', results: searchNames(companies, normaliseName(text, true)) }
}

export function searchCompanies(companies: readonly Company[], query: string): readonly SearchResult[] {
  return searchDirectory(companies, query).results
}

function searchNames(companies: readonly Company[], term: NormalisedName): readonly SearchResult[] {
  const exactCurrent: SearchResult[] = []
  const exactFormer: SearchResult[] = []
  const formattedCurrent: SearchResult[] = []
  const formattedFormer: SearchResult[] = []
  const partialCurrent: SearchResult[] = []
  const partialFormer: SearchResult[] = []
  const unmatched: Company[] = []
  for (const company of companies) {
    const { name, former } = namesFor(company)

    // Only the strongest match for each CIN belongs in the results.
    if (name.literal === term.literal) exactCurrent.push(company)
    else if (former.literal === term.literal) exactFormer.push({ ...company, matchedFormerName: true })
    else if (name.key === term.key) formattedCurrent.push(company)
    else if (former.key === term.key) formattedFormer.push({ ...company, matchedFormerName: true })
    else if (matchesFragment(name, term)) partialCurrent.push(company)
    else if (matchesFragment(former, term)) partialFormer.push({ ...company, matchedFormerName: true })
    else unmatched.push(company)
  }
  const direct = [
    ...exactCurrent, ...exactFormer, ...formattedCurrent, ...formattedFormer,
    ...partialCurrent, ...partialFormer,
  ]

  // A single edit can change a short prefix into an unrelated word (Aaro → Agro).
  // Check both name fields across the directory before deciding to suggest typos.
  if (term.compact.length <= 5 && direct.length > 0) return direct

  const close = findCloseMatches(unmatched, createNameDistance(term, createTypoMatcher(term.expanded)))
  // Retry broken words only when ordinary typing and typo matching did not
  // explain the fragments. Literal and normalised matches always stay first.
  if (!close.length && !partialCurrent.length && !partialFormer.length && term.words.includes(' ')) {
    const retry = createNameDistance(term, createRespacedMatcher(term.key))
    return [...direct, ...findCloseMatches(unmatched, retry)]
  }
  return [...direct, ...close]
}

function findCloseMatches(unmatched: Company[], typoDistance: (name: NormalisedName) => number) {
  const close: (SearchResult & { editDistance: number; matchedFormerName: boolean })[] = []
  for (const company of unmatched) {
    const { name, former } = namesFor(company)
    const currentCost = typoDistance(name)
    const formerCost = typoDistance(former)
    const editDistance = Math.min(currentCost, formerCost)
    if (Number.isFinite(editDistance)) {
      close.push({ ...company, editDistance, matchedFormerName: formerCost < currentCost })
    }
  }
  close.sort((a, b) => a.editDistance - b.editDistance ||
    Number(a.matchedFormerName) - Number(b.matchedFormerName))
  return close
}
