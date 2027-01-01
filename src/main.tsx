import { Fragment, useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowRight, ChevronDown, CircleHelp, Database, Info, LayoutGrid, List, RotateCcw, Search, SearchX, X } from 'lucide-react'
import { loadCompanies, type Company } from './companies'
import { filterCompanies, getFilterOptions, noFilters, type CompanyFilters } from './filters'
import { searchDirectory } from './search'
import { CompanyCard } from './CompanyCard'
import { assignMarks } from './CompanyMark'
import { DirectorySelect } from './DirectorySelect'
import { Pagination } from './Pagination'
import { SearchFeedback } from './SearchFeedback'
import { SearchTips } from './SearchTips'
import './styles.css'

function Directory({ companies }: { companies: Company[] }) {
  const [query, setQuery] = useState('')
  const [submittedEmpty, setSubmittedEmpty] = useState(false)
  const [page, setPage] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [cards, setCards] = useState(false)
  const [filters, setFilters] = useState(noFilters)
  const input = useRef<HTMLInputElement>(null)
  const marks = useMemo(() => assignMarks(companies), [companies])
  const { states, statuses } = useMemo(() => getFilterOptions(companies), [companies])
  const search = useMemo(() => searchDirectory(companies, query), [companies, query])
  const searchResults = search.results
  const searching = search.kind !== 'browse'
  const showBrowseHint = !searching && (submittedEmpty || query.length > 0)
  const noResults = searching && searchResults.length === 0
  const matches = filterCompanies(searchResults, filters)
  const hasFilters = !!(filters.state || filters.status)
  const hiddenByFilters = searchResults.length > 0 && matches.length === 0
  const start = page * pageSize
  const records = matches.slice(start, start + pageSize)
  const onlyClose = !!matches[0]?.editDistance
  let resultLabel = matches.length + (matches.length === 1 ? ' company' : ' companies')
  if (search.kind === 'cin' && matches.length === 1) resultLabel = '1 exact match'
  if (onlyClose) resultLabel = matches.length + (matches.length === 1 ? ' close match' : ' close matches')

  function change(value: string) {
    setQuery(value)
    setSubmittedEmpty(false)
    setPage(0)
  }

  function clear() {
    change('')
    input.current?.focus()
  }

  function changeFilters(next: CompanyFilters) {
    setFilters(next)
    setSubmittedEmpty(false)
    setPage(0)
  }

  function clearFilters() {
    changeFilters(noFilters)
    document.getElementById('results')?.focus()
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    if (!searching) {
      setSubmittedEmpty(true)
      input.current?.focus()
      return
    }
    document.getElementById(noResults ? 'search-issue' : 'results')?.focus()
  }

  function movePage(next: number) {
    setPage(next)
    document.getElementById('results')?.focus()
    document.getElementById('directory')?.scrollIntoView({ block: 'start' })
  }

  return <>
    <section className="hero">
      <div className="wrap">
        <h1>Company search</h1>
        <p>Find a company by its current name, former name or 21&#8209;character CIN.</p>
        <form role="search" onSubmit={submit}>
          <div className="input">
            <Search size={21} aria-hidden />
            <input ref={input} aria-label="Current or former company name or CIN" value={query} spellCheck={false}
              aria-invalid={search.kind === 'invalid' || undefined}
              aria-describedby={showBrowseHint ? 'browse-hint' : noResults ? 'search-help' : undefined}
              autoComplete="off" placeholder="Enter a company name or CIN"
              onChange={event => change(event.target.value)}
              onKeyDown={event => { if (event.key === 'Escape') clear() }} />
            {query && <button type="button" aria-label="Clear search" onClick={clear}><X size={18}/></button>}
          </div>
          <button className="primary">Find company <ArrowRight size={17}/></button>
        </form>
        <div role="status" id="browse-hint">
          {showBrowseHint && <p><Info size={17} aria-hidden />Enter a name or CIN, or use the filters to browse companies.</p>}
        </div>
        <div className="example"><span>Try</span>
          <button onClick={() => change('Chandika Textiles')}>Chandika Textiles</button>
          <button onClick={() => change('Everline Foods')}>Everline Foods</button>
          <button onClick={() => change('U16488TG1997PTC100685')} aria-label="U16488TG1997PTC100685">
            <span className="example-number">U16488TG1997PTC100685</span><span className="example-short">CIN</span>
          </button>
        </div>
      </div>
    </section>
    <main className="wrap" id="directory">
      <div className="heading">
        <div className="summary">
          <h2 id="results" tabIndex={-1} aria-live="polite">{resultLabel}</h2>
          {matches.length > pageSize && <span className="range">Showing {start + 1}–{start + records.length}</span>}
          {hasFilters && <button className="link clear-filters" onClick={clearFilters}>
            <RotateCcw size={14} aria-hidden /> Clear filters
          </button>}
        </div>
        <div className="filters" role="group" aria-label="Filter companies">
          <DirectorySelect label="State" options={states} value={filters.state}
            onChange={state => changeFilters({ ...filters, state })} />
          <DirectorySelect label="Status" options={statuses} value={filters.status}
            onChange={status => changeFilters({ ...filters, status })} />
        </div>
        <div className="view-switch" role="group" aria-label="Results layout">
          <button aria-label="Table view" title="Table view" aria-pressed={!cards} onClick={() => setCards(false)}>
            <List size={19} />
          </button>
          <button aria-label="Card view" title="Card view" aria-pressed={cards} onClick={() => setCards(true)}>
            <LayoutGrid size={17} />
          </button>
        </div>
      </div>
      {records.length > 0 && <div role="table" aria-label="Companies" className={'records' + (cards ? ' cards' : '')}>
        <div role="row" className="columns entry">
          <span role="columnheader">Company &amp; CIN</span>
          <span role="columnheader">State</span>
          <span role="columnheader">Incorporated</span>
          <span role="columnheader">Paid-up capital</span>
          <span role="columnheader">Status</span>
        </div>
        {records.map((record, index) => (
          <Fragment key={record.company_number}>
            {!onlyClose && !!record.editDistance && !records[index - 1]?.editDistance &&
              <div role="row" className="close-heading">
                <div role="cell" aria-colspan={5}><h2>Close matches</h2></div>
              </div>}
            <CompanyCard company={record} mark={marks.get(record.company_number) ?? 0} />
          </Fragment>
        ))}
      </div>}
      {hiddenByFilters && <div role="status" className="panel">
        <SearchX size={32}/>
        <h2>No companies match these filters</h2>
        <p>{searching
          ? searchResults.length + (searchResults.length === 1 ? ' company matches' : ' companies match') + ' your search without filters.'
          : 'Try a different state or status.'}</p>
        <button className="link" onClick={clearFilters}>
          {searching ? 'Show ' + (searchResults.length === 1 ? '1 match' : 'all ' + searchResults.length + ' matches') : 'Show all companies'}
        </button>
      </div>}
      {noResults && <SearchFeedback
        reason={search.kind === 'invalid' ? search.issue : search.kind === 'cin' ? 'cin' : 'name'}
        length={query.trim().length} onClear={clear}
      />}
      {matches.length > 10 && <Pagination page={page} total={matches.length} pageSize={pageSize}
        onPage={movePage} onSize={size => { setPageSize(size); movePage(0) }} />}
    </main>
    <footer className="wrap"><Database size={14} aria-hidden /> Sample directory of {companies.length} fictional companies</footer>
  </>
}

function App() {
  const [companies, setCompanies] = useState<Company[]>()
  const [error, setError] = useState('')
  const [tips, setTips] = useState(false)
  useEffect(() => {
    loadCompanies().then(setCompanies).catch(e => setError(e.message))
  }, [])

  return <>
    <header>
      <div className="wrap">
        <div className="brand"><img alt="" src="./mark.svg" width="25" height="28"/>FILESURE</div>
        <button className="tips-trigger" onClick={() => setTips(!tips)} aria-expanded={tips} aria-controls="tips">
          <CircleHelp size={17}/> Search tips <ChevronDown size={15}/>
        </button>
      </div>
      <div className="wrap" id="tips" hidden={!tips}>
        <SearchTips />
      </div>
    </header>
    {companies ? <Directory companies={companies}/> : error ?
      <main className="panel wrap" role="alert"><h2>Could not load the directory</h2><p>{error}</p>
      <button className="link" onClick={() => location.reload()}>Try again</button></main> :
      <main className="panel wrap" role="status"><Database/> Loading companies…</main>}
  </>
}

createRoot(document.getElementById('root')!).render(<App />)
