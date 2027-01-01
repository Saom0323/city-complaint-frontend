import { Link } from "react-router";

import { STATUSES, formatDate } from "../utils/complaints";
import Panel from "./Panel";

/** One tile per status. Each opens the list with that filter. */
export function StatusTiles({ stats }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {Object.entries(STATUSES).map(([status, { icon: Icon, label, color, text }]) => (
        <li key={status}>
          <Link
            to={`/complaints?status=${status}`}
            className="flex h-full items-center gap-3 rounded-box border border-base-300 bg-base-100 p-3 sm:gap-4 sm:p-4 hover:border-primary"
          >
            <span className={`grid size-10 shrink-0 place-items-center sm:size-12 rounded-field ${color} ${text}`}>
              <Icon className="size-6" aria-hidden />
            </span>
            <span>
              <span className="block text-3xl leading-none font-bold">
                {stats.by_status[status]}
              </span>
              {label}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** How the complaints are divided, as one bar. The tiles above are its legend. */
export function StatusBar({ stats }) {
  const closed = stats.by_status.resolved + stats.by_status.rejected;
  return (
    <div>
      <div className="flex h-3 gap-0.5 overflow-hidden rounded-selector">
        {Object.entries(STATUSES).map(([status, { label, color }]) =>
          stats.by_status[status] ? (
            <div
              key={status}
              className={color}
              style={{ flexGrow: stats.by_status[status] }}
              title={`${label}: ${stats.by_status[status]}`}
            />
          ) : null,
        )}
      </div>
      <p className="mt-2">
        {closed} of {stats.total} complaints closed
      </p>
    </div>
  );
}

/** New complaints per day, one column for each of the last 14 days. */
export function DailyChart({ days }) {
  // At least 4, so that a single complaint does not fill the whole chart.
  const highest = Math.max(...days.map(({ count }) => count), 4);
  const total = days.reduce((sum, { count }) => sum + count, 0);
  const describe = ({ date, count }) => `${formatDate(date)}: ${count}`;

  return (
    <Panel title="New in the last 14 days" action={<span className="text-xl">{total}</span>}>
      <ul className="flex h-32 gap-0.5 border-b border-base-content/40">
        {days.map((day, index) => (
          <li
            key={day.date}
            tabIndex={0}
            aria-label={describe(day)}
            data-tip={describe(day)}
            className={`tooltip flex flex-1 items-end justify-center hover:bg-base-200 ${
              index < 3 ? "tooltip-right" : index > 10 ? "tooltip-left" : ""
            }`}
          >
            <span
              className="block w-full max-w-6 rounded-t-selector bg-primary"
              style={{ height: `${(day.count / highest) * 100}%` }}
            />
          </li>
        ))}
      </ul>
      <div className="mt-1 flex justify-between text-sm">
        <span>{formatDate(days[0].date)}</span>
        <span>Today</span>
      </div>
    </Panel>
  );
}

/** Complaints per category. Each bar opens the list with that filter. */
export function CategoryBars({ categories }) {
  const highest = Math.max(...categories.map(({ count }) => count));
  return (
    <Panel title="By category">
      <ul className="space-y-3">
        {categories.map(({ id, name, count }) => (
          <li key={id}>
            <Link to={`/complaints?category_id=${id}`} className="group block">
              <span className="flex justify-between gap-3">
                <span className="min-w-0 break-words group-hover:underline">{name}</span>
                <span className="font-semibold">{count}</span>
              </span>
              <span
                className="mt-1 block h-2.5 rounded-r-selector bg-primary"
                style={{ width: `${(count / highest) * 100}%` }}
              />
            </Link>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
