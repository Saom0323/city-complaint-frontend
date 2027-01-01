import { STATUSES, formatDateTime } from "../utils/complaints";

/** Every status change of a complaint, oldest first. */
export default function Timeline({ updates }) {
  return (
    <ol>
      {updates.map((update, index) => (
        <li key={update.id} className="relative flex gap-4 pb-6 last:pb-0">
          {index < updates.length - 1 && (
            <span className="absolute top-4 bottom-0 left-[7px] w-0.5 bg-base-300" aria-hidden />
          )}
          <span
            className={`relative mt-1 size-4 shrink-0 rounded-full ${STATUSES[update.status].color}`}
            aria-hidden
          />
          <div className="min-w-0">
            <p className="font-semibold">{STATUSES[update.status].label}</p>
            {update.note && <p className="break-words">{update.note}</p>}
            <p className="text-sm">{formatDateTime(update.created_at)}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
