const ARIA_SORT = { asc: 'ascending', desc: 'descending' }

export default function SortableHeader({ column, sort, onSort }) {
  const active = sort.key === column.key
  const ariaSort = column.sortable ? (active ? ARIA_SORT[sort.direction] : 'none') : undefined

  return (
    <th scope="col" aria-sort={ariaSort} className={column.className}>
      {column.sortable ? (
        <button type="button" className="sort-button" onClick={() => onSort(column.key)}>
          {column.header}
          <span aria-hidden="true" className="ms-1">
            {active ? (sort.direction === 'asc' ? '▲' : '▼') : '↕'}
          </span>
        </button>
      ) : (
        column.header
      )}
    </th>
  )
}
