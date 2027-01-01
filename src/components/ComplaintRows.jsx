import { Link } from "react-router";

import { formatDate } from "../utils/complaints";
import { NumberPlate, PriorityLabel, StatusBadge } from "./Badges";

/** A short list of complaints. With `onUpdate`, each row gets an update button. */
export default function ComplaintRows({ items, onUpdate }) {
  return (
    <ul className="divide-y divide-base-300">
      {items.map((complaint) => (
        <li key={complaint.id} className="flex items-center gap-3 py-3">
          <span className="w-12 shrink-0">
            <NumberPlate id={complaint.id} />
          </span>
          <div className="min-w-0 flex-1">
            <Link
              to={`/complaints/${complaint.id}`}
              className="link link-hover block font-semibold break-words"
            >
              {complaint.title}
            </Link>
            <p className="text-sm break-words">
              {complaint.location}, {formatDate(complaint.created_at)}
            </p>
          </div>
          {onUpdate ? (
            <div className="flex flex-col items-center gap-1 sm:flex-row sm:gap-3">
              <PriorityLabel priority={complaint.priority} />
              <button
                type="button"
                className="btn btn-outline btn-primary btn-sm"
                aria-label={`Update complaint ${complaint.id}`}
                onClick={() => onUpdate(complaint)}
              >
                Update
              </button>
            </div>
          ) : (
            <StatusBadge status={complaint.status} />
          )}
        </li>
      ))}
    </ul>
  );
}
