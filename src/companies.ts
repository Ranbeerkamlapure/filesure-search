import Papa from 'papaparse'

const columns = [
  'company_number', 'name', 'old_name', 'state', 'incorporated', 'status', 'paid_up_capital_inr',
] as const

export type Company = Record<typeof columns[number], string>

export function parseCompanies(csv: string): Company[] {
  const { data, errors, meta } = Papa.parse<Company>(csv, {
    header: true,
    skipEmptyLines: 'greedy',
    transformHeader: header => header.trim(),
    transform: value => value.trim(),
  })
  const missing = columns.filter(key => !meta.fields?.includes(key))
  if (missing.length) throw new Error('Missing columns: ' + missing.join(', '))
  if (errors.length || !data.length) throw new Error('The directory is empty or malformed.')

  const seen = new Set<string>()
  for (const [index, row] of data.entries()) {
    const problem = (reason: string) => new Error('CSV row ' + (index + 2) + ': ' + reason)
    for (const key of columns) {
      if (key !== 'old_name' && !row[key]) throw problem('Missing ' + key)
    }
    const cin = row.company_number.toUpperCase()
    if (!/^[A-Z0-9]{21}$/.test(cin)) throw problem('Invalid CIN')
    if (seen.has(cin)) throw problem('Duplicate CIN')
    if (!/^\d+$/.test(row.paid_up_capital_inr)) throw problem('Invalid capital')
    if (!/^\d{4}-\d{2}-\d{2}$/.test(row.incorporated) ||
        !Number.isFinite(Date.parse(row.incorporated)) ||
        new Date(row.incorporated).toISOString().slice(0, 10) !== row.incorporated) {
      throw problem('Invalid incorporation date')
    }
    seen.add(cin)
  }
  return data
}

export async function loadCompanies() {
  const response = await fetch(import.meta.env.BASE_URL + 'companies.csv')
  if (!response.ok) throw new Error('Unable to load the company directory.')
  return parseCompanies(await response.text()).sort((a, b) =>
    a.name.localeCompare(b.name) || a.company_number.localeCompare(b.company_number))
}
