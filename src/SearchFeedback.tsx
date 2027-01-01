import { SearchX } from 'lucide-react'
import { maxQueryLength, type QueryIssue } from './search'

type Reason = QueryIssue | 'name' | 'cin'

const messages: Record<Reason, { title: string; help: string }> = {
  symbols: {
    title: 'Enter a name or CIN',
    help: 'Symbols alone can’t identify a company. Try a few letters from its current or former name.',
  },
  tooLong: {
    title: 'Search is too long',
    help: 'Use ' + maxQueryLength + ' characters or fewer. Try just the first few words of the company name.',
  },
  cinLength: {
    title: 'Check the CIN length',
    help: 'A CIN has 21 characters.',
  },
  cinCharacters: {
    title: 'Check the characters in the CIN',
    help: 'Remove spaces and punctuation. Enter all 21 letters and digits together.',
  },
  cinFormat: {
    title: 'Check the CIN format',
    help: 'Check the order of the letters and digits. A CIN looks like U16488TG1997PTC100685.',
  },
  cin: {
    title: 'No exact CIN match',
    help: 'This CIN isn’t in this directory. Double-check each character or search by company name.',
  },
  name: {
    title: 'No companies found',
    help: 'Check the spelling, try a shorter part of the current or former name, or enter the full CIN.',
  },
}

type Props = { reason: Reason; length: number; onClear: () => void }

export function SearchFeedback({ reason, length, onClear }: Props) {
  const { title, help } = messages[reason]
  return <div className="panel" role="status" aria-atomic="true">
    <SearchX size={32} aria-hidden />
    <h2 id="search-issue" tabIndex={-1} aria-describedby="search-help">{title}</h2>
    <p id="search-help">{help}{reason === 'cinLength' && ' You entered ' + length + '.'}</p>
    <button className="link" onClick={onClear}>Clear search</button>
  </div>
}
