// Broj kandidata po kategoriji (grupiranje se računa u logic/candidates.js).
export default function CategorySummary({ groups }) {
  return (
    <ul className="list-inline mb-3" aria-label="Broj kandidata po kategoriji">
      {groups.map(({ code, count }) => (
        <li key={code} className="list-inline-item">
          <span className="badge text-bg-light border">
            {code}: {count}
          </span>
        </li>
      ))}
    </ul>
  )
}
