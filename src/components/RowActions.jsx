import { FiEdit2, FiTrash2 } from "react-icons/fi";

/** The edit and delete buttons of a table row. */
export default function RowActions({ name, onEdit, onDelete }) {
  return (
    <div className="flex gap-1">
      <button
        type="button"
        className="btn btn-square btn-sm"
        aria-label={`Edit ${name}`}
        onClick={onEdit}
      >
        <FiEdit2 aria-hidden />
      </button>
      <button
        type="button"
        className="btn btn-square btn-sm text-error"
        aria-label={`Delete ${name}`}
        onClick={onDelete}
      >
        <FiTrash2 aria-hidden />
      </button>
    </div>
  );
}
