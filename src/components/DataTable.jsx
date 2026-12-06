import SortableHeader from './SortableHeader.jsx'

// Vlastita tablica (bez gotovih tabličnih biblioteka). Sortiranje i redoslijed zapisa
// određuje roditelj; tablica samo prikazuje i javlja klik na zaglavlje.
// columns: [{ key, header, sortable, className, render(redak) }]
export default function DataTable({ columns, rows, sort, onSort, caption }) {
  return (
    <div className="table-responsive bg-white border rounded">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">{caption}</caption>
        <thead className="table-light">
          <tr>
            {columns.map((column) => (
              <SortableHeader key={column.key} column={column} sort={sort} onSort={onSort} />
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key} className={column.className}>
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
