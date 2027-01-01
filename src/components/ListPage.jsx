import DataTable from "./DataTable";
import Pagination from "./Pagination";
import { EmptyState, ErrorState, Loading } from "./States";

/** The result of a list request: loading, error, empty, or a table with pages. */
export default function ListPage({ list, filters, columns, empty }) {
  const { data, error, loading, reload } = list;
  const { params, update, isFiltered, clear } = filters;

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <Loading />;
  if (data.total === 0 && isFiltered) {
    return (
      <EmptyState title="Nothing matches these filters">
        <button type="button" className="btn btn-outline btn-primary" onClick={clear}>
          Clear filters
        </button>
      </EmptyState>
    );
  }
  if (data.total === 0) return empty;
  if (data.items.length === 0) {
    // For example after deleting the only item on the last page.
    return (
      <EmptyState title="This page is empty">
        <button
          type="button"
          className="btn btn-outline btn-primary"
          onClick={() => update({ page: data.pages })}
        >
          Go to the last page
        </button>
      </EmptyState>
    );
  }
  return (
    <>
      <DataTable columns={columns} items={data.items} busy={loading} />
      <Pagination
        data={data}
        pageSize={Number(params.page_size)}
        onPage={(page) => update({ page })}
        onPageSize={(page_size) => update({ page_size })}
      />
    </>
  );
}
