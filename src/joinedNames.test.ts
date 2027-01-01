import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './companies'
import { searchCompanies } from './search'

const companies = parseCompanies(readFileSync('public/companies.csv', 'utf8'))

describe('Spelling mistakes with misplaced spaces', () => {
  it.each([
    ['Manthan Logist cs', 'Manthan Logistics', 7, 1],
    ['Mn than Logistics', 'Manthan Logistics', 7, 1],
    ['Man thna Logi stcs', 'Manthan Logistics', 7, 2],
    ['Chandk iaTextiles', 'Chandika Textiles', 5, 1],
    ['Lotus fi eld Helth care Pvt Ltd', 'Lotusfield Healthcare Private Limited', 3, 1],
    ['Evr line Foods', 'Everline Foods', 1, 1],
    ['Everli ne Fods Pvt Ltd', 'Everline Foods', 1, 1],
    ['Evr line Fo ods Ptv Ltd', 'Everline Foods', 1, 2],
  ] as const)('counts only the spelling mistakes in "%s"', (query, corrected, count, edits) => {
    const expected = searchCompanies(companies, corrected)
    expect(expected).toHaveLength(count)
    const hits = searchCompanies(companies, query)
    expect(hits).toEqual(expected.map(c => ({
      ...c, matchedFormerName: !!c.matchedFormerName, editDistance: edits,
    })))
  })

  it('keeps literal and space-only matches first, with a single result per company', () => {
    const sample = [
      { ...companies[0], name: 'Manthan Logistics', old_name: 'Manthan Logistics' },
      { ...companies[1], name: 'Manthan Logistcs', old_name: '' },
      { ...companies[2], name: 'Renamed', old_name: 'Manthan Logist cs' },
      { ...companies[3], name: 'Manthan Logist cs', old_name: '' },
    ]
    expect(searchCompanies(sample, 'Manthan Logist cs')).toEqual([
      sample[3], { ...sample[2], matchedFormerName: true }, sample[1],
      { ...sample[0], matchedFormerName: false, editDistance: 1 },
    ])
  })

  it('rejects generic endings, extra words, three errors and broken CINs', () => {
    for (const query of ['Pri vate Limted', 'te lim', 'Evr line Foods Unknown', 'Evr line Fods Ptv Ltd',
      'U16488 TG1997PTC100685']) {
      expect(searchCompanies(companies, query), query).toEqual([])
    }
  })
})

describe('Spelling mistakes with missing spaces', () => {
  it.each([
    ['ManthanLogistcs', 'Manthan Logistics', 7, 1],
    ['ChandkiaTextiles', 'Chandika Textiles', 5, 1],
    ['ChandkiaTex', 'Chandika Tex', 5, 1],
    ['ManthnaLogistcs', 'Manthan Logistics', 7, 2],
    ['MANthaanLogisticsPvt.Ltd.', 'Manthan Logistics Private Limited', 5, 1],
    ['OrchidleElectricalsIndiaPrivateLimited', 'Orchidale Electricals (India) Private Limited', 1, 1],
    ['IndrayaniHelthcare Private Limited', 'Indrayani Healthcare Private Limited', 4, 1],
    ['LotusfieldHelthcarePvtLtd', 'Lotusfield Healthcare Private Limited', 3, 1],
  ] as const)('finds the expected companies for "%s"', (query, corrected, count, distance) => {
    const expected = searchCompanies(companies, corrected)
    const hits = searchCompanies(companies, query)
    expect(expected).toHaveLength(count)
    expect(hits.map(c => c.company_number)).toEqual(expected.map(c => c.company_number))
    expect(hits.every(c => c.editDistance === distance)).toBe(true)
    expect(hits.map(c => !!c.matchedFormerName)).toEqual(expected.map(c => !!c.matchedFormerName))
  })

  it.each(['EvrlineFoods', 'EverlineFooodsPvtLtd', 'EverlineFoads Pvt. Ltd.', 'EverilneFoods'])(
    'identifies the original former name for "%s"', query => {
      const hits = searchCompanies(companies, query)
      expect(hits).toHaveLength(1)
      expect(hits[0]).toMatchObject({
        name: 'Quillon Agro India Private Limited', old_name: 'Everline Foods Pvt Ltd',
        matchedFormerName: true, editDistance: 1,
      })
    },
  )

  it('keeps exact and normalised matches ahead of typos and chooses one result per CIN', () => {
    const sample = [
      { ...companies[0], name: 'Manthan Logistics', old_name: 'Manthna Logistics' },
      { ...companies[1], name: 'Other', old_name: 'Manthan Logistics' },
      { ...companies[2], name: 'Manthan Logistcs', old_name: '' },
      { ...companies[3], name: 'Renamed', old_name: 'ManthanLogistcs' },
      { ...companies[4], name: 'ManthanLogistcs', old_name: '' },
    ]
    const hits = searchCompanies(sample, 'ManthanLogistcs')
    expect(hits.map(c => c.name)).toEqual([
      'ManthanLogistcs', 'Renamed', 'Manthan Logistcs', 'Manthan Logistics', 'Other',
    ])
    expect(hits.map(c => c.editDistance ?? 0)).toEqual([0, 0, 0, 1, 1])
    expect(hits.map(c => !!c.matchedFormerName)).toEqual([false, true, false, false, true])
  })

  it('matches consecutive words only, including joins after the first word', () => {
    const record = { ...companies[0], name: 'Atlas South Logistics India Private Limited', old_name: '' }
    for (const query of ['Atlas SouthLogistcsIndia', 'SouthLogistcs', 'AtlasSouth LogistcsIndia']) {
      expect(searchCompanies([record], query)[0]).toMatchObject({ ...record, editDistance: 1 })
    }
    expect(searchCompanies([record], 'AtlasLogistcs')).toEqual([])
  })

  it('never guesses on generic suffixes, unrelated text or incorrect CINs', () => {
    for (const query of ['PrivteLimited', 'IndiaPrivateLimted', 'PvtLdt', 'ChandkiaUnrelated',
      'ManthanLogistcsUnrelated', 'U16488TG1997PTC100686']) {
      expect(searchCompanies(companies, query), query).toEqual([])
    }
  })

  it.each(['name', 'old_name'] as const)('recovers a missing letter and first space across %s', field => {
    for (const record of companies) {
      const name = record[field]
      if (!name) continue
      const query = (name.slice(0, 2) + name.slice(3)).replace(' ', '')
      const hits = searchCompanies(companies, query).filter(c => c.company_number === record.company_number)
      expect(hits, query).toHaveLength(1)
      expect(!!hits[0].matchedFormerName, query).toBe(field === 'old_name')
      expect(hits[0].editDistance, query).toBe(1)
    }
  })
})
