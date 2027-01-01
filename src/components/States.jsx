import { useEffect, useState } from "react";
import { FiAlertTriangle, FiInbox } from "react-icons/fi";

export function Loading() {
  const [slow, setSlow] = useState(false);

  // The free server sleeps when nobody uses it and needs time to start again.
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div role="status" className="flex flex-col items-center gap-3 px-4 py-16">
      <span className="loading loading-spinner loading-lg text-primary" />
      <p>{slow ? "The server is waking up. This can take a minute." : "Loading"}</p>
    </div>
  );
}

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-3 px-4 py-16 text-center">
      <FiAlertTriangle className="size-8 text-error" aria-hidden />
      <p className="max-w-md">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-outline btn-primary" onClick={onRetry}>
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-16 text-center">
      <FiInbox className="size-8 text-primary" aria-hidden />
      <p className="text-lg font-semibold">{title}</p>
      {children}
    </div>
  );
}
