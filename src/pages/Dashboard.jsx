import { Link } from "react-router";

import { NumberPlate, StatusBadge } from "../components/Badges";
import PageHeader from "../components/PageHeader";
import { EmptyState, ErrorState, Loading } from "../components/States";
import { useAuth } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";
import { STATUSES, formatDate } from "../utils/complaints";

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const stats = useFetch("/dashboard/stats");
  const recent = useFetch("/complaints", { page_size: 5 });

  function reload() {
    stats.reload();
    recent.reload();
  }

  const error = stats.error || recent.error;
  let content = <Loading />;
  if (error) {
    content = <ErrorState message={error} onRetry={reload} />;
  } else if (stats.data && recent.data) {
    content =
      stats.data.total === 0 ? (
        <EmptyState title={isAdmin ? "No complaints yet" : "You have not reported anything yet"} />
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <StatusSummary stats={stats.data} isAdmin={isAdmin} />
          <RecentComplaints items={recent.data.items} />
          <CategoryBars categories={stats.data.by_category} />
        </div>
      );
  }

  return (
    <>
      <PageHeader title={isAdmin ? "City overview" : `Hello, ${user.full_name}`}>
        {!isAdmin && (
          <Link to="/complaints/new" className="btn btn-primary">
            Report a problem
          </Link>
        )}
      </PageHeader>
      {content}
    </>
  );
}

function StatusSummary({ stats, isAdmin }) {
  const statuses = Object.entries(STATUSES);
  return (
    <section className="rounded-box border border-base-300 bg-base-100 p-5 lg:col-span-2">
      <h2 className="text-xl">
        {stats.total} {stats.total === 1 ? "complaint" : "complaints"}
        {isAdmin && `, ${stats.total_users} registered accounts`}
      </h2>
      <div className="mt-4 flex h-5 gap-0.5 overflow-hidden rounded-selector" aria-hidden>
        {statuses.map(([status, { color }]) =>
          stats.by_status[status] ? (
            <div key={status} className={color} style={{ flexGrow: stats.by_status[status] }} />
          ) : null,
        )}
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4">
        {statuses.map(([status]) => (
          <li key={status}>
            <Link
              to={`/complaints?status=${status}`}
              className="block rounded-field p-2 hover:bg-base-200"
            >
              <span className="block text-4xl font-bold">{stats.by_status[status]}</span>
              <StatusBadge status={status} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function RecentComplaints({ items }) {
  return (
    <section className="min-w-0 rounded-box border border-base-300 bg-base-100 p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-xl">Newest complaints</h2>
        <Link to="/complaints" className="link">
          See all
        </Link>
      </div>
      <ul className="mt-3 divide-y divide-base-300">
        {items.map((complaint) => (
          <li key={complaint.id}>
            <Link
              to={`/complaints/${complaint.id}`}
              className="flex items-center gap-3 py-3 hover:underline"
            >
              <NumberPlate id={complaint.id} />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{complaint.title}</span>
                <span className="text-sm">{formatDate(complaint.created_at)}</span>
              </span>
              <StatusBadge status={complaint.status} />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function CategoryBars({ categories }) {
  const highest = Math.max(...categories.map(({ count }) => count));
  return (
    <section className="min-w-0 rounded-box border border-base-300 bg-base-100 p-5">
      <h2 className="text-xl">Complaints by category</h2>
      <ul className="mt-4 space-y-4">
        {categories.map(({ name, count }) => (
          <li key={name}>
            <div className="flex justify-between gap-3">
              <span className="min-w-0 break-words">{name}</span>
              <span className="font-semibold">{count}</span>
            </div>
            <div
              className="mt-1 h-2.5 rounded-r-selector bg-primary"
              style={{ width: `${(count / highest) * 100}%` }}
              aria-hidden
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
