import type { Company } from './companies'

// Decorative identifiers for the sample records.
const marks = [
  { ink: '#4363d9', tint: '#edf1ff', shape: <>
    <path d="m12 2 11 6-11 6L1 8z" /><path opacity=".55" d="m1 12 2.8-1.5L12 15l8.2-4.5L23 12l-11 6z" />
    <path opacity=".32" d="m1 16 2.8-1.5L12 19l8.2-4.5L23 16l-11 6z" />
  </> },
  { ink: '#16846a', tint: '#e6f7ef', shape: <>
    <path d="M22 2C9 3 5 8 8 16L18 6 9 18C18 20 22 14 22 2Z" />
    <path opacity=".62" d="M2 7c4 1 5 3 5 6 0 4 2 6 5 9C4 21 1 16 2 7Z" />
  </> },
  { ink: '#cc672b', tint: '#fff1e6', shape: <>
    <path d="m12 1 10 5.5v11L12 23 2 17.5v-11z" opacity=".26" />
    <path d="m2 6.5 10 5.6V23L2 17.5z" /><path d="m22 6.5-10 5.6V23l10-5.5z" opacity=".62" />
  </> },
  { ink: '#8550cb', tint: '#f2ebff', shape: <>
    <path d="M2 11 8 2h6L8 11v11H2z" /><path d="M10 11 16 2h6l-6 9v11h-6z" opacity=".58"/>
  </> },
  { ink: '#c45183', tint: '#fcecf3', shape: <>
    <path d="M11 11H7a5 5 0 1 1 5-5v5zm2 2h4a5 5 0 1 1-5 5v-5z" />
    <path opacity=".55" d="M13 11V7a5 5 0 1 1 5 5h-5zm-2 2v4a5 5 0 1 1-5-5h5z" />
  </> },
  { ink: '#177cab', tint: '#e6f5fc', shape: <>
    <path d="M14 1 2 14h9L9 23 22 9h-9z" /><path opacity=".4" d="M2 3h8L2 11zM22 21h-8l8-8z" />
  </> },
  { ink: '#4f64b2', tint: '#edf0fb', shape: <>
    <path d="m12 1 6 11-6 11-6-11z" /><path opacity=".48" d="M1 4h7L4 12l4 8H1zm22 0h-7l4 8-4 8h7z" />
  </> },
  { ink: '#208485', tint: '#e5f7f6', shape: <>
    <path d="M2 21V10l6-4v15zm8 0V5l6-4v20z" /><path opacity=".52" d="M18 21V9l5 3v9z" />
  </> },
]

// Allocate marks once for the full directory so filtering never changes a mark.
// For same-name companies, take the next free symbol when their CINs collide.
export function assignMarks(companies: readonly Company[]) {
  const assigned = new Map<string, number>()
  const usedByName = new Map<string, Set<number>>()
  for (const { name, company_number: cin } of companies) {
    const used = usedByName.get(name) ?? new Set<number>()
    let index = parseInt(cin.slice(-1), 36) % marks.length
    if (used.size === marks.length) used.clear()
    while (used.has(index)) index = (index + 1) % marks.length
    used.add(index)
    usedByName.set(name, used)
    assigned.set(cin, index)
  }
  return assigned
}

export function CompanyMark({ index }: { index: number }) {
  const mark = marks[index]
  return <span className="company-mark" style={{ backgroundColor: mark.tint }} aria-hidden>
    <svg width="23" height="23" viewBox="0 0 24 24" fill={mark.ink}>{mark.shape}</svg>
  </span>
}
