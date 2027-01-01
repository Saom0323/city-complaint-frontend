/**
 * A table where there is room for it, and a list of cards everywhere else.
 * Many columns need more room, so the width of the box decides, not the screen.
 * columns: [{ header, cell: (item) => content }]
 */
export default function DataTable({ columns, items, busy = false }) {
  const isWide = columns.length > 6;

  return (
    <div className={`@container ${busy ? "opacity-50" : ""}`} aria-busy={busy}>
      <div className={isWide ? "hidden @4xl:block" : "hidden @2xl:block"}>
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

      <ul className={`divide-y divide-base-300 ${isWide ? "@4xl:hidden" : "@2xl:hidden"}`}>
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
