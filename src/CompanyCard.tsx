import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import type { SearchResult } from './search'
import { CompanyMark } from './CompanyMark'

const date = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
})
function capital(amount: number) {
  const crore = amount >= 10000000
  return '₹' + Number((amount / (crore ? 10000000 : 100000)).toFixed(2)) + (crore ? ' Cr' : ' lakh')
}

export function CompanyCard({ company, mark }: { company: SearchResult; mark: number }) {
  const [message, setMessage] = useState('')
  const timeout = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timeout.current), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(company.company_number)
      setMessage('Copied')
    } catch {
      setMessage('Select the CIN and copy it manually.')
    }
    window.clearTimeout(timeout.current)
    timeout.current = window.setTimeout(() => setMessage(''), 2500)
  }
  return <article role="row" className="company entry">
    <div role="cell" className="identity">
      <CompanyMark index={mark} />
      <div className="identity-text">
        <h3>{company.name}</h3>
        {company.old_name && (
          <p>
            {company.matchedFormerName
              ? <strong className="former-match">Matched former name</strong>
              : 'Formerly'}{' '}
            {company.old_name}
          </p>
        )}
        <div className="cin">
          <code>{company.company_number}</code>
          <button aria-label={'Copy CIN ' + company.company_number} title="Copy CIN" onClick={copy}>
            {message === 'Copied' ? <Check size={15}/> : <Copy size={14}/>}
          </button>
          <small role="status">{message}</small>
        </div>
      </div>
    </div>
    <div role="cell" className="state"><span className="field-label">State</span>{company.state}</div>
    <div role="cell" className="date"><span className="field-label">Incorporated</span>
      <time dateTime={company.incorporated}>{date.format(new Date(company.incorporated))}</time>
    </div>
    <div role="cell" className="capital" title={'₹' + Number(company.paid_up_capital_inr).toLocaleString('en-IN')}>
      <span className="field-label">Paid-up capital</span>{capital(Number(company.paid_up_capital_inr))}
    </div>
    <div role="cell" className="status">
      <span className="badge" data-status={company.status}>{company.status}</span>
    </div>
  </article>
}
