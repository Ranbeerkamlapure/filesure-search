import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './companies'
import { searchCompanies } from './search'

const companies = parseCompanies(readFileSync('public/companies.csv', 'utf8'))

describe('Company name formatting', () => {
  it.each(['Manthan-Logistics', 'MANthanLogistics', 'Manthan ‑ Logistics', 'thanLogis'])(
    'finds the same seven companies for "%s", including partial names', query => {
      const expected = companies.filter(c => c.name.startsWith('Manthan Logistics'))
      expect(expected).toHaveLength(7)
      expect(searchCompanies(companies, query)).toEqual(expected)
    },
  )

  it.each(['Everline-Foods', 'EverlineFoodsPvtLtd', '  EVERLINE  (foods) -- Pvt-Ltd  '])(
    'shows the original former name for "%s"', query => {
      const original = companies.find(c => c.old_name === 'Everline Foods Pvt Ltd')!
      expect(searchCompanies(companies, query)).toEqual([{ ...original, matchedFormerName: true }])
    },
  )

  it('keeps the word inside parentheses and the registered spelling on the card', () => {
    const original = companies.find(c => c.company_number === 'U21285UP1992PTC156855')!
    for (const query of ['Orchidale Electricals India Private Limited', 'OrchidaleElectricals(India)PrivateLimited']) {
      expect(searchCompanies(companies, query)).toEqual([original])
    }
    expect(searchCompanies(companies, 'Orchidale Electricals Private Limited')).not.toContainEqual(original)
  })

  it('ranks the exact spelling first in either direction when only parentheses differ', () => {
    const plain = 'Udayan Agro India Limited'
    const bracketed = 'Udayan Agro (India) Limited'
    for (const [first, second] of [[plain, bracketed], [bracketed, plain]]) {
      expect(searchCompanies(companies, first).map(c => c.name)).toEqual([first, second])
    }
  })

  it('handles punctuation stored in either field and keeps the strongest hit per CIN', () => {
    const records = [
      { ...companies[0], name: 'Alpha Foods (India) Holdings', old_name: '' },
      { ...companies[1], name: 'Beta', old_name: 'Alpha-Foods (India)' },
      { ...companies[2], name: 'Alpha-Foods India', old_name: 'Alpha Foods India' },
      { ...companies[3], name: 'AlphaFoodsIndia', old_name: '' },
      { ...companies[4], name: 'Alpha Foods India', old_name: '' },
    ]
    expect(searchCompanies(records, 'alpha foods india')).toEqual([
      records[4], { ...records[2], matchedFormerName: true }, records[3],
      { ...records[1], matchedFormerName: true }, records[0],
    ])
  })

  it('still handles spelling mistakes around separators', () => {
    expect(searchCompanies(companies, 'Evrline-Foods')).toEqual(searchCompanies(companies, 'Evrline Foods'))
    const matches = searchCompanies(companies, 'Orchidle Electricals India Private Limited')
    expect(matches).toHaveLength(1)
    expect(matches[0]).toMatchObject({ company_number: 'U21285UP1992PTC156855', editDistance: 1 })
  })

  it('distinguishes empty input from punctuation alone and keeps CIN matching strict', () => {
    expect(searchCompanies(companies, '   ')).toEqual(companies)
    for (const query of ['(', ')', '--', ' ( - ) ', 'U16488-TG1997PTC100685']) {
      expect(searchCompanies(companies, query)).toEqual([])
    }
  })

  it('avoids accidental short fragments at word boundaries but accepts joined initials', () => {
    const original = { ...companies[0], name: 'A-B Telecom Private Limited', old_name: '' }
    const sample = [companies[0], original]
    expect(searchCompanies(sample, 'tel')).toEqual([original])
    expect(searchCompanies(sample, 'AB')).toEqual([original])
    expect(searchCompanies(companies, 'atel')).toEqual([])
    expect(searchCompanies(companies, 'el')).toHaveLength(
      companies.filter(c => /el/i.test(c.name) || /el/i.test(c.old_name)).length,
    )
  })

  it('recognises equivalent suffixes in joined and hyphenated names', () => {
    expect(searchCompanies(companies, 'ManthanLogisticsPvtLtd')).toEqual(
      searchCompanies(companies, 'Manthan Logistics Private Limited'),
    )
    expect(searchCompanies(companies, 'Everline-Foods-PrivateLimited')).toEqual(
      searchCompanies(companies, 'Everline Foods Pvt Ltd'),
    )
    expect(searchCompanies(companies, 'EverlineFoodsPvt.Ltd.')).toEqual(
      searchCompanies(companies, 'Everline Foods Pvt Ltd'),
    )
  })
})

describe('Private company suffixes', () => {
  const suffixes = ['Pvt Ltd', 'Pvt. Ltd.', 'Private Limited']

  it.each(suffixes)('prefers the exact "%s" spelling in either field and returns each CIN once', suffix => {
    const current = suffixes.map((ending, i) => ({
      ...companies[i], name: 'Atlas ' + ending, old_name: '',
    }))
    const renamed = { ...companies[3], name: 'Atlas Private Limited', old_name: 'Atlas Pvt. Ltd.' }
    const limited = { ...companies[4], name: 'Atlas Limited', old_name: '' }
    const hits = searchCompanies([limited, renamed, ...current], ' ATLAS   ' + suffix.toUpperCase())
    expect(hits).toHaveLength(4)
    expect(new Set(hits.map(c => c.company_number)).size).toBe(4)
    expect(hits).not.toContainEqual(limited)
    const exact = hits.filter(c => (c.matchedFormerName ? c.old_name : c.name) === 'Atlas ' + suffix)
    expect(exact).toHaveLength(suffix === 'Pvt Ltd' ? 1 : 2)
    expect(hits.slice(0, exact.length)).toEqual(exact)
    if (suffix === 'Pvt. Ltd.') {
      expect(hits[0]).toEqual(current[1])
      expect(hits[1]).toEqual({ ...renamed, matchedFormerName: true })
    }
  })

  it('matches partial names and suffixes alone without duplicating a company', () => {
    for (const prefix of ['', 'Healthcare ']) {
      const expected = companies.filter(c => [c.name, c.old_name].some(name =>
        name.endsWith(prefix + 'Private Limited') || name.endsWith(prefix + 'Pvt Ltd'),
      )).map(c => c.company_number).sort()
      for (const suffix of suffixes) {
        const hits = searchCompanies(companies, prefix + suffix)
        expect(hits.map(c => c.company_number).sort()).toEqual(expected)
      }
    }
  })

  it('preserves a literal fragment while the user types an abbreviation', () => {
    const former = companies.find(c => c.old_name === 'Everline Foods Pvt Ltd')!
    expect(searchCompanies(companies, 'Everline Foods Pvt L')).toEqual([{ ...former, matchedFormerName: true }])
  })
})
