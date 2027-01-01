import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './companies'
import { searchCompanies } from './search'

const companies = parseCompanies(readFileSync('public/companies.csv', 'utf8'))

describe('Fragments near legal endings', () => {
  it.each([
    'telom', 'telim', 'telimi', 'ate li', 'TE-LIMITED', 'e lim', 'eLimited',
    'vtltd', 'vt ltd', 'imite', 'vate', 'iapri', 'spriv',
  ])('does not treat "%s" as a company name just because of its ending', query => {
    expect(searchCompanies(companies, query)).toHaveLength(0)
  })

  it('still finds the same letters inside genuine current and former names', () => {
    const current = { ...companies[0], name: 'Atlas Telim Networks Limited', old_name: '' }
    const renamed = { ...companies[1], name: 'New Foods Private Limited', old_name: 'Telim Foods Pvt Ltd' }
    const unrelated = { ...companies[2], name: 'Atlas Foods Private Limited', old_name: 'Delta Pvt Ltd' }
    expect(searchCompanies([unrelated, renamed, current], 'Telim')).toEqual([
      current, { ...renamed, matchedFormerName: true },
    ])
  })

  it('keeps joined fragments in the business name and complete words next to a legal ending', () => {
    expect(searchCompanies(companies, 'thanLogis')).toHaveLength(7)
    expect(searchCompanies(companies, 'LogisticsPri')).toEqual(searchCompanies(companies, 'Logistics Pvt'))
    expect(searchCompanies(companies, 'LogisticsPri')).toHaveLength(25)
    const former = searchCompanies(companies, 'FoodsPvt').find(c => c.old_name === 'Everline Foods Pvt Ltd')
    expect(former?.matchedFormerName).toBe(true)
  })
})

describe('Relevance while typing short names', () => {
  it.each([
    ['Aarohan', ['Aar', 'Aaro', '  aArO  ', 'Aaroh'], 19, 2],
    ['Indrayani', ['Indr', 'Indra', '  INdra  ', 'Indray'], 33, 5],
  ] as const)('keeps the same current and former %s matches across keystrokes', (name, queries, count, formerCount) => {
    const current = companies.filter(c => c.name.startsWith(name))
    const former = companies.filter(c => c.old_name.startsWith(name) && !c.name.startsWith(name))
    const expected = [...current, ...former.map(c => ({ ...c, matchedFormerName: true }))]
    expect(expected).toHaveLength(count)
    expect(former).toHaveLength(formerCount)
    for (const query of queries) {
      expect(searchCompanies(companies, query), query).toEqual(expected)
    }
  })

  it('uses a direct former-name match even when an earlier current name is one edit away', () => {
    const near = { ...companies[0], name: 'River Trading', old_name: '' }
    const direct = { ...companies[1], name: 'Atlas Trading', old_name: 'Rivet Foods' }
    expect(searchCompanies([near, direct], 'Rivet')).toEqual([{ ...direct, matchedFormerName: true }])
  })

  it.each([
    ['Argo', 'Agro', 59],
    ['Inrfa', 'Infra', 51],
    ['Fods', 'Foods', 49],
  ] as const)('recovers "%s" when no direct match exists', (query, word, count) => {
    const hits = searchCompanies(companies, query)
    const expected = companies.filter(c => c.name.includes(word) || c.old_name.includes(word))
    expect(hits).toHaveLength(count)
    expect(hits.map(c => c.company_number).sort()).toEqual(expected.map(c => c.company_number).sort())
    for (const hit of hits) {
      expect(hit.editDistance).toBe(1)
      expect(hit.matchedFormerName).toBe(!hit.name.includes(word))
    }
  })
})
