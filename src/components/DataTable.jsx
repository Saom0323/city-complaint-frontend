/**
 * A table on wide screens and a list of cards on phones.
 * columns: [{ header, cell: (item) => content }]
 */
export default function DataTable({ columns, items, busy = false }) {
  return (
    <div className={busy ? "opacity-50" : ""} aria-busy={busy}>
      <div className="hidden md:block">
        <table className="table">
          <thead>
            <tr className="text-base-content">
              {columns.map(({ header }) => (
                <th key={header}>{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                {columns.map(({ header, cell }) => (
                  <td key={header}>{cell(item)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="divide-y divide-base-300 md:hidden">
        {items.map((item) => (
          <li key={item.id} className="p-4">
            <dl className="grid grid-cols-[6.5rem_1fr] items-center gap-x-3 gap-y-2">
              {columns.map(({ header, cell }) => (
                <div key={header} className="contents">
                  <dt className="text-sm">{header}</dt>
                  <dd className="min-w-0 break-words">{cell(item)}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </div>
  );
}
