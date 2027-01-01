import { ChevronLeft, ChevronRight } from 'lucide-react'
import { DirectorySelect } from './DirectorySelect'

type Props = {
  page: number
  total: number
  pageSize: number
  onPage: (page: number) => void
  onSize: (size: number) => void
}

// Keep the two ends and the current page's neighbours within reach.
export function pageNumbers(current: number, count: number) {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1)
  if (current < 5) return [1, 2, 3, 4, 5, null, count]
  if (current > count - 4) return [1, null, count - 4, count - 3, count - 2, count - 1, count]
  return [1, null, current - 1, current, current + 1, null, count]
}

export function Pagination({ page, total, pageSize, onPage, onSize }: Props) {
  const count = Math.ceil(total / pageSize)
  const current = page + 1
  return <nav className="pagination" aria-label="Company pages">
    <div className="page-options">Rows per page
      <DirectorySelect label="Rows per page" value={String(pageSize)}
        options={['10', '25', '50']} onChange={size => onSize(Number(size))} />
    </div>
    <div className="page-buttons">
      <button onClick={() => onPage(page - 1)} aria-label="Previous" disabled={page === 0}>
        <ChevronLeft size={17} />
      </button>
      {pageNumbers(current, count).map((number, i) => number === null
        ? <span key={'gap-' + i} aria-hidden>…</span>
        : <button key={number} onClick={() => onPage(number - 1)} aria-label={'Page ' + number}
            aria-current={number === current ? 'page' : undefined}>{number}</button>
      )}
      <button onClick={() => onPage(page + 1)} aria-label="Next" disabled={current === count}>
        <ChevronRight size={17} />
      </button>
    </div>
  </nav>
}
