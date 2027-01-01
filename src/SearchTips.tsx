const statusGuide = [
  ['Active', 'The company is still registered. This label does not assess its financial health.'],
  ['Strike Off', 'The Registrar has removed the company’s name from the register.'],
  ['Amalgamated', 'The company merged with another company.'],
  ['Under Liquidation', 'A liquidator is winding up the company and handling its assets and debts.'],
] as const

export function SearchTips() {
  return (
    <div className="tips-layout">
      <section>
        <h2>How to search</h2>
        <ul>
          <li>Try a current or former name in any case. You can skip spaces, hyphens and parentheses. Exact matches appear first.</li>
          <li>For “Private Limited”, try “Pvt”, “Pvt Ltd”, “Pvt Limited”, “Private Ltd”, “(P) Ltd” or “P. Ltd.”. Dotted initials such as “P.V.T. Ltd” and “Pvt. L.T.D.” also work. Use “Ltd” for “Limited”.</li>
          <li>Use the 21-character Corporate Identification Number (CIN) to tell similar companies apart.</li>
          <li>Filter by state or status with or without a name. <strong>Clear filters</strong> keeps your text. Press <strong>Esc</strong> in the search field to clear only the text.</li>
        </ul>
      </section>
      <section>
        <h2>Company statuses</h2>
        <ul className="status-guide">
          {statusGuide.map(([status, meaning]) => (
            <li key={status}>
              <span className="badge" data-status={status}>{status}</span>
              <span>{meaning}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
