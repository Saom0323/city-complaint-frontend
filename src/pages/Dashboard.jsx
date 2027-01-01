import { useState } from "react";
import { FiTag, FiUsers } from "react-icons/fi";
import { Link } from "react-router";

import ComplaintRows from "../components/ComplaintRows";
import {
  CategoryBars,
  DailyChart,
  StatusBar,
  StatusTiles,
} from "../components/DashboardCharts";
import PageHeader from "../components/PageHeader";
import Panel from "../components/Panel";
import { EmptyState, ErrorState, Loading } from "../components/States";
import { StatusModal } from "../components/StatusForm";
import { useAuth } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const { data: stats, error, reload } = useFetch("/dashboard/stats");

  return (
    <>
      <PageHeader title={isAdmin ? "City overview" : `Hello, ${user.full_name}`}>
        {isAdmin ? (
          <div className="flex flex-wrap gap-2">
            <Link to="/admin/categories" className="btn btn-outline btn-primary">
              <FiTag aria-hidden /> Manage categories
            </Link>
            <Link to="/admin/users" className="btn btn-outline btn-primary">
              <FiUsers aria-hidden /> Manage users{stats && ` (${stats.total_users})`}
            </Link>
          </div>
        ) : (
          <Link to="/complaints/new" className="btn btn-primary">
            Report a problem
          </Link>
        )}
      </PageHeader>

      {error && <ErrorState message={error} onRetry={reload} />}
      {!error && !stats && <Loading />}
      {stats?.total === 0 && (
        <EmptyState
          title={isAdmin ? "No complaints yet" : "You have not reported anything yet"}
        />
      )}
      {stats?.total > 0 && (
        <div className="space-y-6">
          <StatusTiles stats={stats} />
          <StatusBar stats={stats} />
          <div className="grid items-start gap-6 xl:grid-cols-[2fr_1fr]">
            {isAdmin ? (
              <NeedsAttention stats={stats} onUpdated={reload} />
            ) : (
              <NewestComplaints />
            )}
            <div className="grid min-w-0 items-start gap-6 md:grid-cols-2 xl:grid-cols-1">
              <DailyChart days={stats.by_day} />
              <CategoryBars categories={stats.by_category} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

const OPEN_STATUSES = { pending: "Pending", in_progress: "In progress" };

/** Open complaints, most urgent first. Admins can update them without leaving. */
function NeedsAttention({ stats, onUpdated }) {
  const [status, setStatus] = useState("pending");
  const [updating, setUpdating] = useState(null);
  const { data, error, loading, reload } = useFetch("/complaints", {
    status,
    sort_by: "priority",
    page_size: 8,
  });

  return (
    <Panel
      title="Needs attention"
      action={
        <div className="join">
          {Object.entries(OPEN_STATUSES).map(([value, label]) => (
            <button
              key={value}
              type="button"
              aria-pressed={status === value}
              className={`btn join-item btn-sm ${status === value ? "btn-primary" : ""}`}
              onClick={() => setStatus(value)}
            >
              {label} ({stats.by_status[value]})
            </button>
          ))}
        </div>
      }
    >
      {error && <ErrorState message={error} onRetry={reload} />}
      {!error && !data && <Loading />}
      {data && (
        <div className={loading ? "opacity-50" : ""} aria-busy={loading}>
          {data.total === 0 ? (
            <EmptyState title="Nothing is waiting here" />
          ) : (
            <ComplaintRows items={data.items} onUpdate={setUpdating} />
          )}
          {data.total > data.items.length && (
            <Link to={`/complaints?status=${status}&sort_by=priority`} className="link">
              See all {data.total}
            </Link>
          )}
        </div>
      )}
      {updating && (
        <StatusModal
          complaint={updating}
          onUpdated={() => {
            reload();
            onUpdated();
          }}
          onClose={() => setUpdating(null)}
        />
      )}
    </Panel>
  );
}

function NewestComplaints() {
  const { data, error, reload } = useFetch("/complaints", { page_size: 6 });
  return (
    <Panel
      title="Newest complaints"
      action={
        <Link to="/complaints" className="link">
          See all
        </Link>
      }
    >
      {error && <ErrorState message={error} onRetry={reload} />}
      {!error && !data && <Loading />}
      {data && <ComplaintRows items={data.items} />}
    </Panel>
  );
}
