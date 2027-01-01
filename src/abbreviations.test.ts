import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './companies'
import { searchCompanies } from './search'

const companies = parseCompanies(readFileSync('public/companies.csv', 'utf8'))
const alternateForms = ['P.V.T. Ltd', 'Pvt. L.T.D.', '(P) Ltd', 'P. Ltd.']
const privateForms = ['Pvt', 'Pvt.', 'Private Ltd', 'Private Ltd.', 'Pvt Limited', 'Pvt. Limited', 'Pvt Ltd',
  ...alternateForms, 'P.V.T. L.T.D.', '(P) Limited']
const limitedForms = ['Ltd', 'Ltd.', 'Limited', 'L.T.D.']

describe('Legal endings on current and former names', () => {
  it.each(privateForms)('finds both private companies for "Aarohan Agro %s"', suffix => {
    const results = searchCompanies(companies, 'Aarohan Agro ' + suffix)
    expect(results.map(c => c.company_number).sort()).toEqual([
      'U62177TG1996PTC124660', 'U67246MH2007PTC135483',
    ])
    expect(results.every(c => c.editDistance === undefined)).toBe(true)
  })

  it.each(limitedForms)('keeps "%s" distinct from private companies, including former names', suffix => {
    const current = searchCompanies(companies, 'Aarohan Agro ' + suffix)
    expect(current.map(c => c.company_number)).toEqual(['U84883GJ2013PLC125071'])
    const former = searchCompanies(companies, 'Devgiri Chemicals ' + suffix)
    expect(former).toHaveLength(1)
    expect(former[0]).toMatchObject({
      name: 'Lotusfield Chemicals (India) Limited', old_name: 'Devgiri Chemicals Limited',
      matchedFormerName: true,
    })
    expect(former[0].editDistance).toBeUndefined()
  })

  it('keeps results visible while typing the abbreviated and mixed private endings', () => {
    const privateMatches = companies.filter(c => c.name === 'Manthan Logistics Private Limited')
    const allMatches = companies.filter(c => c.name.startsWith('Manthan Logistics'))
    expect(privateMatches).toHaveLength(5)
    for (const suffix of ['Pvt. Ltd.', 'Private Ltd', 'Pvt Limited', ...alternateForms]) {
      for (let i = 1; i <= suffix.length; i++) {
        const typed = suffix.slice(0, i)
        const query = 'Manthan Logistics ' + typed
        const expected = typed === '(' ? allMatches : privateMatches
        expect(searchCompanies(companies, query), query).toEqual(expected)
      }
    }
  })

  it('handles abbreviated suffixes on their own without mixing the two groups', () => {
    for (const suffix of [...privateForms, ...limitedForms]) {
      const expected = companies.filter(c => c.name.endsWith(' Private Limited') === privateForms.includes(suffix))
      expect(searchCompanies(companies, suffix), suffix).toEqual(expected)
    }
  })

  it('ranks literal current then former spellings before aliases and returns each CIN once', () => {
    for (const suffix of ['Pvt', 'Pvt Limited', 'Private Ltd', 'Ltd', ...alternateForms]) {
      const full = suffix === 'Ltd' ? 'Limited' : 'Private Limited'
      const exact = 'Atlas ' + suffix
      const alias = 'Atlas ' + full
      const sample = [
        { ...companies[0], name: 'New Atlas', old_name: alias },
        { ...companies[1], name: alias, old_name: '' },
        { ...companies[2], name: alias, old_name: exact },
        { ...companies[3], name: exact, old_name: alias },
      ]
      expect(searchCompanies(sample, exact.toUpperCase())).toEqual([
        sample[3], { ...sample[2], matchedFormerName: true },
        sample[1], { ...sample[0], matchedFormerName: true },
      ])
      expect(searchCompanies(sample, alias)).toEqual([
        sample[1], sample[2], { ...sample[0], matchedFormerName: true },
        { ...sample[3], matchedFormerName: true },
      ])
    }
  })

  it.each(alternateForms)('matches current and former names for "%s" without charging a typo', suffix => {
    const results = searchCompanies(companies, 'Lotusfield Healthcare ' + suffix)
    expect(results.map(c => c.company_number)).toEqual([
      'U90022DL2017PTC126578', 'U95186RJ1992PTC115207', 'U60065GJ2012PTC149868',
    ])
    expect(results.every(c => c.editDistance === undefined)).toBe(true)
    expect(results.slice(1).every(c => c.matchedFormerName && c.old_name === 'Lotusfield Healthcare Pvt Ltd')).toBe(true)
    const typo = searchCompanies(companies, 'Evr line Foods ' + suffix)
    expect(typo).toHaveLength(1)
    expect(typo[0]).toMatchObject({ matchedFormerName: true, editDistance: 1 })
  })

  it('keeps the final P in a business name and leaves initials in the middle alone', () => {
    const sample = [
      { ...companies[0], name: 'Deep Ltd', old_name: '' },
      { ...companies[1], name: 'Dee (P) Ltd', old_name: '' },
      { ...companies[2], name: 'P. Foods Limited', old_name: '' },
    ]
    expect(searchCompanies(sample, 'Deep L.T.D.')).toEqual([sample[0]])
    expect(searchCompanies(sample, 'Dee (P) Ltd')).toEqual([sample[1]])
    expect(searchCompanies(sample, 'Dee Private Limited')).toEqual([sample[1]])
    expect(searchCompanies(sample, 'P Foods Ltd')).toEqual([sample[2]])
  })

  it('recognises suffixes with punctuation, missing spaces, or a typo in the name', () => {
    for (const suffix of ['PVT', 'PrivateLtd.', 'pvt-limited']) {
      const hits = searchCompanies(companies, 'LotusfieldHelthcare' + suffix)
      expect(hits.map(c => c.company_number)).toEqual([
        'U90022DL2017PTC126578', 'U95186RJ1992PTC115207', 'U60065GJ2012PTC149868',
      ])
      expect(hits.map(c => c.matchedFormerName)).toEqual([false, true, true])
      expect(hits.every(c => c.editDistance === 1)).toBe(true)
    }
    const former = searchCompanies(companies, 'DevgriChemicalsLtd.')
    expect(former).toHaveLength(1)
    expect(former[0]).toMatchObject({ matchedFormerName: true, editDistance: 1 })
  })

  it('leaves words inside a company name intact', () => {
    const other = { ...companies[0], name: 'Atlas Private Label Trading Limited', old_name: '' }
    expect(searchCompanies([other], 'Atlas Pvt Label Trading Ltd')).toEqual([])
    expect(searchCompanies([other], 'Atlas Private Label Trading Ltd')).toEqual([other])
  })
})

describe('Misspelled company endings', () => {
  it.each(['Ptv Ltd', 'Pvt Ldt', 'Private Limted', 'Pvt Limted', 'Ptv. Ltd.', 'Privte Ltd'])(
    'finds the current and both former Lotusfield names for "%s"', suffix => {
      const hits = searchCompanies(companies, 'Lotusfield Healthcare ' + suffix)
      expect(hits.map(c => c.company_number)).toEqual([
        'U90022DL2017PTC126578', 'U95186RJ1992PTC115207', 'U60065GJ2012PTC149868',
      ])
      expect(hits.map(c => c.matchedFormerName)).toEqual([false, true, true])
      expect(hits.slice(1).every(c => c.old_name === 'Lotusfield Healthcare Pvt Ltd')).toBe(true)
      expect(hits.every(c => c.editDistance === 1)).toBe(true)
    },
  )

  it('keeps the two legal forms separate even when the ending is misspelled', () => {
    const limited = searchCompanies(companies, 'Aarohan Agro Ldt')
    expect(limited.map(c => c.company_number)).toEqual(['U84883GJ2013PLC125071'])
    expect(limited[0].editDistance).toBe(1)
    const privateHits = searchCompanies(companies, 'Aarohan Agro Ptv Ltd')
    expect(privateHits.map(c => c.company_number).sort()).toEqual([
      'U62177TG1996PTC124660', 'U67246MH2007PTC135483',
    ])
  })

  it('shares the two-edit budget with the company name, even without spaces', () => {
    for (const query of ['EvrlineFoodsPtvLtd', 'Evrline Foods Private Limted', 'Evrline-Foods Pvt. Ldt.']) {
      const hits = searchCompanies(companies, query)
      expect(hits, query).toHaveLength(1)
      expect(hits[0]).toMatchObject({
        name: 'Quillon Agro India Private Limited', old_name: 'Everline Foods Pvt Ltd',
        matchedFormerName: true, editDistance: 2,
      })
    }
    expect(searchCompanies(companies, 'Evrline Fods Ptv Ltd')).toEqual([])
  })

  it('ranks literal spellings first and keeps the strongest match for each CIN', () => {
    const sample = [
      { ...companies[0], name: 'Atlas Private Limited', old_name: 'Atlas Pvt Ltd' },
      { ...companies[1], name: 'Atlas Private Limited', old_name: 'Atlas Ptv Ltd' },
      { ...companies[2], name: 'Atlas Ptv Ltd', old_name: '' },
    ]
    expect(searchCompanies(sample, 'Atlas Ptv Ltd')).toEqual([
      sample[2], { ...sample[1], matchedFormerName: true },
      { ...sample[0], matchedFormerName: false, editDistance: 1 },
    ])
  })

  it('requires more than a misspelled generic ending to suggest companies', () => {
    for (const query of ['Ptv Ltd', 'Pvt Ldt', 'Private Limted', 'India Ptv Ltd', 'IndiaPrivateLimted']) {
      expect(searchCompanies(companies, query), query).toEqual([])
    }
  })
})
