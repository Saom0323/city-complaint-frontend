import { PRIORITIES, STATUSES } from "../utils/complaints";

export function NumberPlate({ id, large = false }) {
  return <span className={`plate ${large ? "px-4 pt-3 pb-2 text-3xl" : "px-2.5 pt-2 pb-1.5"}`}>{id}</span>;
}

export function StatusBadge({ status }) {
  const { label, color } = STATUSES[status];
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap">
      <span className={`size-2.5 rounded-full ${color}`} aria-hidden />
      {label}
    </span>
  );
}

export function PriorityLabel({ priority }) {
  return (
    <span className={priority === "high" ? "font-semibold text-error" : ""}>
      {PRIORITIES[priority]}
    </span>
  );
}
