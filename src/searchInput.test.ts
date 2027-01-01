import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './companies'
import { searchCompanies, searchDirectory, maxQueryLength } from './search'

const companies = parseCompanies(readFileSync('public/companies.csv', 'utf8'))

describe('Search input', () => {
  it('browses the directory for empty or whitespace-only input', () => {
    for (const value of ['', ' \t\n ', ' '.repeat(5000)]) {
      const outcome = searchDirectory(companies, value)
      expect(outcome.kind).toBe('browse')
      expect(outcome.results).toBe(companies)
    }
  })

  it.each(['!!!', ' @#$ ', '(-)', '…', '🔍', '\u200b'])('recognises symbols alone in "%s"', value => {
    expect(searchDirectory(companies, value)).toMatchObject({ issue: 'symbols', results: [] })
  })

  it('keeps punctuation around real words out of the spelling distance', () => {
    const current = searchCompanies(companies, 'Manthan Logistics')
    expect(current).toHaveLength(7)
    expect(searchCompanies(companies, ' “Manthan@Logistics!” ')).toEqual(current)
    const former = searchCompanies(companies, 'Everline Foods Pvt Ltd')
    expect(former[0].matchedFormerName).toBe(true)
    expect(searchCompanies(companies, 'Everline / Foods, Pvt. Ltd.')).toEqual(former)
  })

  it('checks the length after trimming and never silently searches a truncated prefix', () => {
    const text = 'a'.repeat(maxQueryLength)
    const sample = [{ ...companies[0], name: text }]
    expect(searchCompanies(sample, '  ' + text + '  ')).toEqual(sample)
    for (const value of [text + 'b', 'Manthan ' + 'x'.repeat(5000), '1'.repeat(100000)]) {
      expect(searchDirectory(sample, value)).toMatchObject({ issue: 'tooLong', results: [] })
    }
  })

  it('keeps ordinary misses and 21-letter name searches separate from CIN problems', () => {
    expect(searchDirectory(companies, 'zzzzzzz')).toMatchObject({ kind: 'name', results: [] })
    const sample = [{ ...companies[0], name: 'A'.repeat(21) }]
    expect(searchDirectory(sample, sample[0].name)).toMatchObject({ kind: 'name', results: sample })
  })
})

describe('CIN input', () => {
  it.each([
    ['U16488', 'cinLength'],
    ['100685', 'cinLength'],
    ['U16488TG1997PTC1006850', 'cinLength'],
    ['U16488-TG1997PTC100685', 'cinCharacters'],
    ['U16488 TG1997PTC100685', 'cinCharacters'],
    ['U16488TG1997PTC10068!', 'cinCharacters'],
    ['U16488TG1997PTC10068O', 'cinFormat'],
    ['123456789012345678901', 'cinFormat'],
  ])('explains the problem with "%s" without guessing', (query, issue) => {
    expect(searchDirectory(companies, query)).toMatchObject({ issue, results: [] })
  })

  it('keeps an unknown well-formed CIN out of name matching', () => {
    const unknown = 'U16488TG1997PTC100686'
    const sample = [{ ...companies[0], name: unknown }]
    expect(searchDirectory(sample, unknown)).toEqual({ kind: 'cin', results: [] })
  })

  it('finds all 600 CINs exactly, ignoring case and outer spaces only', () => {
    for (const row of companies) {
      const outcome = searchDirectory(companies, '  ' + row.company_number.toLowerCase() + '  ')
      expect(outcome.kind).toBe('cin')
      expect(outcome.results).toEqual([row])
    }
  })
})
