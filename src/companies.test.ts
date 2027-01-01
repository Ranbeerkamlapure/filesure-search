import { describe, it, expect } from 'vitest'
import { readFileSync } from 'node:fs'
import { parseCompanies } from './companies'
import { findByCin, searchCompanies } from './search'

const csv = readFileSync('public/companies.csv', 'utf8')
const companies = parseCompanies(csv)
const [header, first] = csv.trim().split(/\r?\n/)
const fixture = (...rows: string[]) => [header, ...rows].join('\n')

describe('Company directory', () => {
  it('preserves all records including blank former names and identical names', () => {
    expect(companies).toHaveLength(600)
    expect(new Set(companies.map(c => c.company_number)).size).toBe(600)
    expect(companies.filter(c => !c.old_name)).toHaveLength(510)
    expect(companies.filter(c => c.name === 'Manthan Logistics Private Limited')).toHaveLength(5)
  })
  it('rejects missing columns, empty directories and damaged rows', () => {
    expect(() => parseCompanies(csv.replace('old_name', 'other'))).toThrow(/old_name/)
    expect(() => parseCompanies(header)).toThrow()
    expect(() => parseCompanies(fixture(first + ',extra'))).toThrow()
    expect(() => parseCompanies(fixture(first.replace('2023-07-22', '2023-02-30')))).toThrow(/date/)
  })
  it('rejects blank and duplicate CINs', () => {
    expect(() => parseCompanies(fixture(first.slice(first.indexOf(','))))).toThrow(/company_number/)
    expect(() => parseCompanies(fixture(first, first.toLowerCase()))).toThrow(/Duplicate CIN/)
  })
})

describe('Company search', () => {
  it('returns every CIN sharing a full name, even with mixed case and uneven spacing', () => {
    const results = searchCompanies(companies, '  cHanDIka   TEXTILES\tPrivate  Limited  ')
    expect(results.map(c => c.company_number).sort()).toEqual([
      'U48131KA2018PTC181652', 'U63241UP2023PTC100000', 'U64234WB1998PTC181515',
    ])
    expect(results.every(c => c.name === 'Chandika Textiles Private Limited')).toBe(true)
  })
  it('matches fragments anywhere in a current name, including across word boundaries', () => {
    expect(searchCompanies(companies, 'DIKA   tex')).toHaveLength(5)
    expect(searchCompanies(companies, 'Manthan Logistics')).toHaveLength(7)
  })
  it('normalises the stored name for comparison and ranks full matches first', () => {
    const shorter = { ...companies[0], name: 'Chandika   Textiles' }
    expect(searchCompanies([companies[0], shorter], 'chandika textiles')).toEqual([shorter, companies[0]])
  })
  it('keeps every company under its registered name across the directory', () => {
    for (const name of new Set(companies.map(c => c.name))) {
      const exact = companies.filter(c => c.name === name)
      expect(searchCompanies(companies, name).slice(0, exact.length)).toEqual(exact)
    }
  })
  it('browses all companies for whitespace and returns no unrelated records', () => {
    expect(searchCompanies(companies, ' \t  ')).toEqual(companies)
    expect(searchCompanies(companies, 'zzzzzzz')).toEqual([])
  })
  it('preserves exact CIN lookup in the shared input', () => {
    expect(searchCompanies(companies, ' u16488tg1997ptc100685 ')).toEqual([companies[5]])
    expect(searchCompanies(companies, 'U16488TG1997PTC100686')).toEqual([])
  })
})

describe('Former company names', () => {
  it('finds a previous name by fragment or full name and preserves the original spelling', () => {
    for (const query of ['  eVerLine   FOODs ', 'Everline Foods Pvt Ltd']) {
      const results = searchCompanies(companies, query)
      expect(results).toHaveLength(1)
      expect(results[0]).toMatchObject({
        name: 'Quillon Agro India Private Limited',
        old_name: 'Everline Foods Pvt Ltd',
        matchedFormerName: true,
      })
    }
  })

  it('places current names ahead of former names for both exact and partial matches', () => {
    const name = 'Indrayani Healthcare Private Limited'
    const exact = searchCompanies(companies, name)
    expect(exact.map(c => c.name)).toEqual([
      name, name, 'Jaldhara Trading Private Limited', 'Rangoliya Chemicals Private Limited',
    ])
    expect(exact.slice(2).every(c => c.matchedFormerName && c.old_name === name)).toBe(true)

    const partial = searchCompanies(companies, 'indrayani healthcare')
    expect(partial.map(c => !!c.matchedFormerName)).toEqual([false, false, false, true, true])
  })

  it.each(['Pvt Ltd', 'Pvt. Ltd.', 'Private Limited'])(
    'finds every Lotusfield Healthcare CIN for "%s" with literal matches first', suffix => {
      const hits = searchCompanies(companies, 'Lotusfield Healthcare ' + suffix)
      const current = 'U90022DL2017PTC126578'
      const former = ['U95186RJ1992PTC115207', 'U60065GJ2012PTC149868']
      const expected = suffix === 'Pvt Ltd' ? [...former, current] : [current, ...former]
      expect(hits.map(c => c.company_number)).toEqual(expected)
      expect(hits.filter(c => c.matchedFormerName).map(c => c.old_name)).toEqual([
        'Lotusfield Healthcare Pvt Ltd', 'Lotusfield Healthcare Pvt Ltd',
      ])
      expect(hits.every(c => c.editDistance === undefined)).toBe(true)
    },
  )

  it('ranks an exact former name above a fragment of a longer current name', () => {
    const longer = { ...companies[0], name: 'Everline Foods Pvt Ltd Holdings' }
    const renamed = companies.find(c => c.old_name === 'Everline Foods Pvt Ltd')!
    const hits = searchCompanies([longer, renamed], 'Everline Foods Pvt Ltd')
    expect(hits.map(c => c.company_number)).toEqual([renamed.company_number, longer.company_number])
  })

  it('returns a CIN only once when both fields match and keeps the current match first', () => {
    // 60 current names + 6 former names - 2 companies matching both.
    const results = searchCompanies(companies, 'textiles')
    expect(results).toHaveLength(64)
    expect(new Set(results.map(c => c.company_number)).size).toBe(64)
    expect(results.slice(0, 60)).toEqual(companies.filter(c => c.name.includes('Textiles')))
    expect(results.slice(60).every(c => c.matchedFormerName)).toBe(true)
  })

  it('finds all 90 renamed companies by their former name without altering other searches', () => {
    const renamed = companies.filter(c => c.old_name)
    expect(renamed).toHaveLength(90)
    for (const original of renamed) {
      const hits = searchCompanies(companies, original.old_name)
        .filter(c => c.company_number === original.company_number)
      expect(hits).toHaveLength(1)
      expect(hits[0].matchedFormerName).toBe(true)
      expect(searchCompanies(companies, original.company_number)[0].matchedFormerName).toBeFalsy()
    }
  })
})

describe('Spelling mistakes in company names', () => {
  it.each(['name', 'old_name'] as const)('recovers four controlled typos per distinct %s', field => {
    const names = new Set(companies.map(c => c[field]).filter(Boolean))
    // The CSV uses both India spellings and two private-company suffixes.
    const csvName = (value: string) => value.replace(/[()]/g, '').replace(/ Pvt Ltd$/, ' Private Limited')
    for (const name of names) {
      // Derive the expected CINs from the original rows, independently of the search code.
      const target = csvName(name)
      const expected = companies.filter(c =>
        csvName(c.name).includes(target) || csvName(c.old_name).includes(target))
        .map(c => c.company_number).sort()
      const typos = [
        name.slice(0, 2) + name.slice(3),         // remove the third letter
        name.slice(0, 2) + 'x' + name.slice(2),   // insert a letter
        name.slice(0, 2) + 'x' + name.slice(3),   // replace the third letter
        name[0] + name[2] + name[1] + name.slice(3), // swap adjacent letters
      ]
      for (const typo of typos) {
        expect(typo).not.toBe(name)
        const actual = searchCompanies(companies, typo).map(c => c.company_number).sort()
        expect(actual, typo).toEqual(expected)
      }
    }
  })

  it.each([
    ['Chandkia Textiles', 'Chandika Textiles'], // neighbouring letters swapped
    ['MANthan    logistcs', 'Manthan Logistics'], // missing letter
    ['Vasundhara Agro', 'Vasundhra Agro'], // extra letter
    ['Kaveriya Chemicxls', 'Kaveriya Chemicals'], // replaced letter
    ['Sahyadriya Helthcare', 'Sahyadriya Healthcare'],
    ['Chandkia Textils', 'Chandika Textiles'], // one in each word
    ['Chandkia Tex', 'Chandika Tex'], // still typing the last word
  ])('finds the same companies for "%s" as for "%s"', (query, spelling) => {
    const expected = companies.filter(c => c.name.includes(spelling) || c.old_name.includes(spelling))
    expect(expected.length).toBeGreaterThan(0)
    const results = searchCompanies(companies, query)
    expect(results.map(c => c.company_number).sort()).toEqual(expected.map(c => c.company_number).sort())
    expect(results.every(c => c.editDistance && c.editDistance > 0)).toBe(true)
  })

  it('keeps the correct former name visible for typos in short and full queries', () => {
    for (const query of ['Evrline Foods', 'Everline Fooods Pvt Ltd', '  EVERILNE   foods  ']) {
      const hits = searchCompanies(companies, query)
      expect(hits).toHaveLength(1)
      expect(hits[0]).toMatchObject({
        name: 'Quillon Agro India Private Limited', old_name: 'Everline Foods Pvt Ltd',
        matchedFormerName: true, editDistance: 1,
      })
    }
  })

  it('counts only the real typo across equivalent current and former names', () => {
    for (const suffix of ['Pvt Ltd', 'Pvt. Ltd.', 'Private Limited']) {
      const hits = searchCompanies(companies, 'Lotusfield Helthcare ' + suffix)
      expect(hits.map(c => c.company_number)).toEqual([
        'U90022DL2017PTC126578', 'U95186RJ1992PTC115207', 'U60065GJ2012PTC149868',
      ])
      expect(hits.map(c => c.matchedFormerName)).toEqual([false, true, true])
      expect(hits.every(c => c.editDistance === 1)).toBe(true)
    }
  })

  it('can recover a spelling mistake combined with the other spelling of Pvt Ltd', () => {
    const current = searchCompanies(companies, 'Manthan Logistcs Pvt. Ltd.')
    expect(current).toHaveLength(5)
    expect(current.every(c => c.name === 'Manthan Logistics Private Limited')).toBe(true)
    const former = searchCompanies(companies, 'Evrline Foods Private Limited')
    expect(former).toHaveLength(1)
    expect(former[0]).toMatchObject({ old_name: 'Everline Foods Pvt Ltd', matchedFormerName: true })
  })

  it('ranks literal matches first, then closest spellings, preferring current names on ties', () => {
    const sample = [
      { ...companies[0], name: 'Chandekx' },
      { ...companies[1], name: 'Other', old_name: 'Chandica' },
      { ...companies[2], name: 'Chandkia', old_name: 'Chandica' },
      { ...companies[3], name: 'Chandika Textiles' },
      { ...companies[4], name: 'Renamed', old_name: 'Chandika' },
      { ...companies[5], name: 'Chandika' },
    ]
    const hits = searchCompanies(sample, 'Chandika')
    expect(hits.map(c => c.name)).toEqual([
      'Chandika', 'Renamed', 'Chandika Textiles', 'Chandkia', 'Other', 'Chandekx',
    ])
    expect(hits.map(c => c.editDistance ?? 0)).toEqual([0, 0, 0, 1, 1, 2])
    expect(hits[3].matchedFormerName).toBeFalsy()
    expect(hits[4].matchedFormerName).toBe(true)
  })

  it('uses the closer of the two names and returns each company only once', () => {
    const row = { ...companies[0], name: 'Chandekx', old_name: 'Chandica' }
    expect(searchCompanies([row], 'Chandika')).toEqual([
      { ...row, matchedFormerName: true, editDistance: 1 },
    ])
    expect(searchCompanies([row], 'Chandekx')).toEqual([row])
  })

  it('rejects unrelated queries, vague fragments, suffix-only guesses and incorrect CINs', () => {
    for (const q of ['zzzzzzz', 'zzzzzzz Private Limited', 'Privat Limited', 'Qzx', '!!!',
      'Chandkia Unrelated', 'U16488TG1997PTC100686', 'x'.repeat(5000)]) {
      expect(searchCompanies(companies, q), q).toEqual([])
    }
  })
})

describe('Exact CIN lookup', () => {
  it('returns the correct record for all 600 IDs, including lowercase and outer spaces', () => {
    for (const row of companies) {
      expect(findByCin(companies, row.company_number)).toBe(row)
      expect(findByCin(companies, ' ' + row.company_number.toLowerCase() + '  ')).toBe(row)
    }
  })
  it('keeps the two Telangana Manthan records separate', () => {
    expect(findByCin(companies, 'U16488TG1997PTC100685')?.incorporated).toBe('1997-10-23')
    expect(findByCin(companies, 'U98736TG2000PTC157129')?.incorporated).toBe('2000-12-05')
  })
  it('never guesses for blank, partial or incorrect IDs', () => {
    for (const q of ['', '  ', '100685', 'U16488TG1997PTC100686', 'x'.repeat(5000)]) {
      expect(findByCin(companies, q)).toBeUndefined()
    }
  })
})
