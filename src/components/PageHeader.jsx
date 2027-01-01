import { Link } from "react-router";

/** Breadcrumb, page title and the buttons beside it. */
export default function PageHeader({ title, parents = [], children }) {
  return (
    <div className="mb-6">
      {parents.length > 0 && (
        <nav aria-label="Breadcrumb" className="breadcrumbs pt-0 text-sm">
          <ul>
            {parents.map(({ to, label }) => (
              <li key={to}>
                <Link to={to}>{label}</Link>
              </li>
            ))}
            <li aria-current="page">{title}</li>
          </ul>
        </nav>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">{title}</h1>
        {children}
      </div>
    </div>
  );
}
