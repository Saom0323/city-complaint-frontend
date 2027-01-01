import { useId } from "react";

const CLASSES = {
  input: "input w-full",
  select: "select w-full",
  textarea: "textarea w-full",
};

/** A label, an input, and the error below it. `as` can be input, select or textarea. */
export default function Field({ label, error, hint, as: Tag = "input", options, ...props }) {
  const id = useId();
  const note = error || hint;
  const errorClass = error ? `${Tag}-error` : "";

  return (
    <div>
      <label htmlFor={id} className="mb-1 block font-medium">
        {label}
      </label>
      <Tag
        id={id}
        className={`${CLASSES[Tag]} ${errorClass}`}
        aria-invalid={Boolean(error)}
        aria-describedby={note ? `${id}-note` : undefined}
        {...props}
      >
        {options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Tag>
      {note && (
        <p id={`${id}-note`} className={`mt-1 text-sm ${error ? "text-error" : ""}`}>
          {note}
        </p>
      )}
    </div>
  );
}

export function FormError({ message }) {
  if (!message) return null;
  return (
    <p role="alert" className="rounded-field border border-error px-3 py-2 text-error">
      {message}
    </p>
  );
}

export function SubmitButton({ submitting, children, className = "" }) {
  return (
    <button type="submit" className={`btn btn-primary ${className}`} disabled={submitting}>
      {submitting && <span className="loading loading-spinner loading-sm" />}
      {children}
    </button>
  );
}
