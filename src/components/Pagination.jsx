import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

export default function Pagination({ data, pageSize, onPage, onPageSize }) {
  const { page, pages, total, page_size, items } = data;
  const first = (page - 1) * page_size + 1;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-base-300 p-4">
      <p>
        {first} to {first + items.length - 1} of {total}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2">
          Per page
          <select
            className="select select-sm w-20"
            value={pageSize}
            onChange={(event) => onPageSize(event.target.value)}
          >
            {[5, 10, 20, 50].map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-square btn-sm"
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => onPage(page - 1)}
          >
            <FiChevronLeft aria-hidden />
          </button>
          <span>
            Page {page} of {pages}
          </span>
          <button
            type="button"
            className="btn btn-square btn-sm"
            aria-label="Next page"
            disabled={page >= pages}
            onClick={() => onPage(page + 1)}
          >
            <FiChevronRight aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
