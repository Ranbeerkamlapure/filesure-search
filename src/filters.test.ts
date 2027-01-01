import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './companies'
import { searchCompanies } from './search'
import { filterCompanies, getFilterOptions } from './filters'

const companies = parseCompanies(readFileSync('public/companies.csv', 'utf8'))

describe('Company filters', () => {
  it('derives unique, sorted choices from the supplied directory', () => {
    const options = getFilterOptions(companies)
    expect(options.states).toHaveLength(10)
    expect(options.statuses).toEqual(['Active', 'Amalgamated', 'Strike Off', 'Under Liquidation'])
    expect(getFilterOptions([companies[0], companies[0], { ...companies[0], state: 'Goa' }]))
      .toEqual({ states: ['Goa', 'Uttar Pradesh'], statuses: ['Strike Off'] })
  })

  it.each([
    ['', '', 600],
    ['Karnataka', '', 62],
    ['', 'Active', 339],
    ['Karnataka', 'Active', 35],
    ['Delhi', 'Amalgamated', 4],
  ] as const)('browses state "%s" and status "%s" without search text', (state, status, count) => {
    const hits = filterCompanies(searchCompanies(companies, '  '), { state, status })
    expect(hits).toHaveLength(count)
    for (const hit of hits) {
      if (state) expect(hit.state).toBe(state)
      if (status) expect(hit.status).toBe(status)
    }
  })

  it('retains both distinct CINs for the active Telangana Manthan companies', () => {
    const results = searchCompanies(companies, 'Manthan Logistics')
    const hits = filterCompanies(results, { state: 'Telangana', status: 'Active' })
    expect(hits.map(c => c.company_number)).toEqual(['U16488TG1997PTC100685', 'U98736TG2000PTC157129'])
    expect(filterCompanies(results, { state: 'West Bengal', status: '' })).toHaveLength(0)
    expect(filterCompanies(results, { state: '', status: '' })).toHaveLength(7)
  })

  it('preserves search ranking and former-name labels when narrowing by status', () => {
    const results = searchCompanies(companies, 'Indrayani Healthcare Private Limited')
    const active = filterCompanies(results, { state: '', status: 'Active' })
    expect(active.map(c => c.name)).toEqual(['Indrayani Healthcare Private Limited', 'Jaldhara Trading Private Limited'])
    expect(active[1].matchedFormerName).toBe(true)
  })

  it('keeps fuzzy matches and applies filters to exact CIN lookups', () => {
    const hits = filterCompanies(searchCompanies(companies, 'Chandkia Textiles'), { state: 'Karnataka', status: '' })
    expect(hits).toHaveLength(1)
    expect(hits[0].editDistance).toBe(1)
    const exact = searchCompanies(companies, hits[0].company_number)
    expect(filterCompanies(exact, { state: 'Karnataka', status: 'Active' })).toEqual(exact)
    expect(filterCompanies(exact, { state: '', status: 'Strike Off' })).toHaveLength(0)
  })
})
