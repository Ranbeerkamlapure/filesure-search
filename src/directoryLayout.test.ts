import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { parseCompanies } from './companies'
import { assignMarks } from './CompanyMark'
import { pageNumbers } from './Pagination'

const companies = parseCompanies(readFileSync('public/companies.csv', 'utf8'))

describe('Directory layout', () => {
  it('gives every company in a same-name group a distinct visual mark', () => {
    const marks = assignMarks(companies)
    expect(marks.size).toBe(companies.length)
    const seen = new Set(companies.map(c => c.name + '/' + marks.get(c.company_number)))
    expect(seen.size).toBe(companies.length)
  })

  it.each([1, 7, 8, 12, 24, 60])('keeps the current and end pages in reach across %i pages', count => {
    for (let current = 1; current <= count; current++) {
      const controls = pageNumbers(current, count)
      expect(controls.length).toBeLessThanOrEqual(7)
      expect(controls[0]).toBe(1)
      expect(controls.at(-1)).toBe(count)
      const numbers = controls.filter(n => n !== null)
      expect(numbers).toContain(current)
      expect(numbers).toContain(Math.max(current - 1, 1))
      expect(numbers).toContain(Math.min(current + 1, count))
      expect(numbers).toEqual([...new Set(numbers)].sort((a, b) => a - b))
    }
  })
})
