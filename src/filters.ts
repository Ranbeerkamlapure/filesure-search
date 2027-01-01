import type { Company } from './companies'
import type { SearchResult } from './search'

export type CompanyFilters = { state: string; status: string }
export const noFilters: CompanyFilters = { state: '', status: '' }

// Use the whole directory so an option doesn't disappear as the user searches.
export function getFilterOptions(companies: readonly Company[]) {
  return {
    states: [...new Set(companies.map(c => c.state))].sort(),
    statuses: [...new Set(companies.map(c => c.status))].sort(),
  }
}

export function filterCompanies(results: readonly SearchResult[], { state, status }: CompanyFilters) {
  if (!state && !status) return results
  return results.filter(company =>
    (!state || company.state === state) && (!status || company.status === status)
  )
}
