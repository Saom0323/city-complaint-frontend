import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";

import { NumberPlate, PriorityLabel, StatusBadge } from "../components/Badges";
import { FilterSelect, SearchBox, SortSelect } from "../components/Filters";
import ListPage from "../components/ListPage";
import PageHeader from "../components/PageHeader";
import { EmptyState } from "../components/States";
import { StatusModal } from "../components/StatusForm";
import { useAuth } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";
import useListParams from "../hooks/useListParams";
import { formatDate, priorityOptions, statusOptions } from "../utils/complaints";

const SORT_OPTIONS = [
  { value: "created_at:desc", label: "Newest first" },
  { value: "created_at:asc", label: "Oldest first" },
  { value: "priority:desc", label: "Most urgent first" },
  { value: "title:asc", label: "Title, A to Z" },
  { value: "title:desc", label: "Title, Z to A" },
];

const COLUMNS = [
  { header: "Number", cell: (item) => <NumberPlate id={item.id} /> },
  {
    header: "Complaint",
    cell: (item) => (
      <>
        <Link to={`/complaints/${item.id}`} className="link link-hover font-semibold">
          {item.title}
        </Link>
        <span className="block text-sm">{item.location}</span>
      </>
    ),
  },
  { header: "Category", cell: (item) => item.category.name },
  { header: "Priority", cell: (item) => <PriorityLabel priority={item.priority} /> },
  { header: "Status", cell: (item) => <StatusBadge status={item.status} /> },
  {
    header: "Reported",
    cell: (item) => <span className="whitespace-nowrap">{formatDate(item.created_at)}</span>,
  },
];

export default function Complaints() {
  const { isAdmin } = useAuth();
  const filters = useListParams({
    search: "",
    status: "",
    priority: "",
    category_id: "",
    date_from: "",
    date_to: "",
    sort_by: "created_at",
    order: "desc",
  });
  const { params, query, update, isFiltered, clear } = filters;
  const list = useFetch("/complaints", query);
  const [updating, setUpdating] = useState(null); // the complaint in the status modal
  const categories = useFetch("/categories", { page_size: 100 });
  const categoryOptions = (categories.data?.items ?? []).map(({ id, name }) => ({
    value: String(id),
    label: name,
  }));

  const adminColumns = [
    ...COLUMNS,
    { header: "Reported by", cell: (item) => item.user.full_name },
    {
      header: "Action",
      cell: (item) => (
        <button
          type="button"
          className="btn btn-outline btn-primary btn-sm"
          aria-label={`Update complaint ${item.id}`}
          onClick={() => setUpdating(item)}
        >
          Update
        </button>
      ),
    },
  ];

  return (
    <>
      <PageHeader title={isAdmin ? "All complaints" : "My complaints"}>
        {!isAdmin && (
          <Link to="/complaints/new" className="btn btn-primary">
            Report a problem
          </Link>
        )}
      </PageHeader>

      <div className="rounded-box border border-base-300 bg-base-100">
        <div className="space-y-3 border-b border-base-300 p-4">
          <SearchBox
            value={params.search}
            placeholder="Search by title, location or number"
            onSearch={(search) => update({ search })}
          />
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
            <FilterSelect
              label="Status"
              all="All"
              value={params.status}
              options={statusOptions}
              onChange={(status) => update({ status })}
            />
            <FilterSelect
              label="Category"
              all="All"
              value={params.category_id}
              options={categoryOptions}
              onChange={(category_id) => update({ category_id })}
            />
            <FilterSelect
              label="Priority"
              all="All"
              value={params.priority}
              options={priorityOptions}
              onChange={(priority) => update({ priority })}
            />
            <SortSelect params={params} options={SORT_OPTIONS} update={update} />
            <DateFilter
              label="From"
              value={params.date_from}
              max={params.date_to}
              onChange={(date_from) => update({ date_from })}
            />
            <DateFilter
              label="To"
              value={params.date_to}
              min={params.date_from}
              onChange={(date_to) => update({ date_to })}
            />
          </div>
          {isFiltered && (
            <button type="button" className="link" onClick={clear}>
              Clear filters
            </button>
          )}
        </div>
        <ListPage
          list={list}
          filters={filters}
          columns={isAdmin ? adminColumns : COLUMNS}
          empty={
            <EmptyState title="No complaints yet">
              {!isAdmin && <p>Use “Report a problem” to send your first one.</p>}
            </EmptyState>
          }
        />
      </div>

      {updating && (
        <StatusModal
          complaint={updating}
          onUpdated={list.reload}
          onClose={() => setUpdating(null)}
        />
      )}
    </>
  );
}

/** The browser controls this input, because a date typed by hand is incomplete at first. */
function DateFilter({ label, value, min, max, onChange }) {
  const input = useRef(null);

  // Show changes from outside, such as "Clear filters", but never while typing.
  useEffect(() => {
    if (input.current !== document.activeElement) input.current.value = value;
  }, [value]);

  return (
    <label className="block text-sm">
      {label}
      <input
        ref={input}
        type="date"
        className="input mt-1 w-full"
        defaultValue={value}
        min={min || "2000-01-01"}
        max={max || "2100-01-01"}
        onChange={(event) => {
          // While the year 2026 is typed, the value is first the year 0002.
          const date = event.target.value;
          if (date === "" || (date >= "2000-01-01" && date <= "2100-01-01")) onChange(date);
        }}
      />
    </label>
  );
}
