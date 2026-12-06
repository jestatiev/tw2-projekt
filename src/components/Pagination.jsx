import { pageWindow } from '../logic/pagination.js'

export default function Pagination({ page, pages, onPageChange }) {
  if (pages <= 1) return null

  return (
    <nav aria-label="Straničenje">
      <ul className="pagination pagination-sm mb-0 flex-wrap">
        <li className={`page-item${page === 1 ? ' disabled' : ''}`}>
          <button type="button" className="page-link" disabled={page === 1} onClick={() => onPageChange(page - 1)}>
            Prethodna
          </button>
        </li>
        {pageWindow(page, pages).map((number) => (
          <li key={number} className={`page-item${number === page ? ' active' : ''}`}>
            <button
              type="button"
              className="page-link"
              aria-current={number === page ? 'page' : undefined}
              aria-label={`Stranica ${number}`}
              onClick={() => onPageChange(number)}
            >
              {number}
            </button>
          </li>
        ))}
        <li className={`page-item${page === pages ? ' disabled' : ''}`}>
          <button type="button" className="page-link" disabled={page === pages} onClick={() => onPageChange(page + 1)}>
            Sljedeća
          </button>
        </li>
      </ul>
    </nav>
  )
}
