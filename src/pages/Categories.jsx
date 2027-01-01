import { useState } from "react";
import toast from "react-hot-toast";

import api from "../api/client";
import ConfirmModal from "../components/ConfirmModal";
import Field, { FormError, SubmitButton } from "../components/Field";
import { SearchBox, SortSelect } from "../components/Filters";
import ListPage from "../components/ListPage";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import RowActions from "../components/RowActions";
import { EmptyState } from "../components/States";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import useListParams from "../hooks/useListParams";
import { formatDate } from "../utils/complaints";
import { checkLength, collect } from "../utils/validation";

const SORT_OPTIONS = [
  { value: "name:asc", label: "Name, A to Z" },
  { value: "name:desc", label: "Name, Z to A" },
  { value: "created_at:desc", label: "Newest first" },
];

export default function Categories() {
  const filters = useListParams({ search: "", sort_by: "name", order: "asc" });
  const list = useFetch("/categories", filters.query);
  const [editing, setEditing] = useState(null); // a category, or {} for a new one
  const [deleting, setDeleting] = useState(null);

  async function deleteCategory() {
    await api.delete(`/categories/${deleting.id}`);
    toast.success("Category deleted");
    list.reload();
  }

  const columns = [
    { header: "Name", cell: (item) => <span className="font-semibold">{item.name}</span> },
    { header: "Description", cell: (item) => item.description || "None" },
    { header: "Added", cell: (item) => formatDate(item.created_at) },
    {
      header: "Actions",
      cell: (item) => (
        <RowActions
          name={item.name}
          onEdit={() => setEditing(item)}
          onDelete={() => setDeleting(item)}
        />
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Categories">
        <button type="button" className="btn btn-primary" onClick={() => setEditing({})}>
          Add category
        </button>
      </PageHeader>
      <div className="rounded-box border border-base-300 bg-base-100">
        <div className="grid items-end gap-3 border-b border-base-300 p-4 sm:grid-cols-[1fr_12rem]">
          <SearchBox
            value={filters.params.search}
            placeholder="Search by name"
            onSearch={(search) => filters.update({ search })}
          />
          <SortSelect params={filters.params} options={SORT_OPTIONS} update={filters.update} />
        </div>
        <ListPage
          list={list}
          filters={filters}
          columns={columns}
          empty={
            <EmptyState title="No categories yet">
              <p>Add one so that people can send complaints.</p>
            </EmptyState>
          }
        />
      </div>

      {editing && (
        <CategoryModal
          category={editing}
          onSaved={list.reload}
          onClose={() => setEditing(null)}
        />
      )}
      {deleting && (
        <ConfirmModal
          title={`Delete ${deleting.name}?`}
          confirmLabel="Delete category"
          onConfirm={deleteCategory}
          onClose={() => setDeleting(null)}
        >
          Only a category without complaints can be deleted. This cannot be undone.
        </ConfirmModal>
      )}
    </>
  );
}

function CategoryModal({ category, onSaved, onClose }) {
  const isNew = !category.id;
  const { field, formError, submitting, handleSubmit } = useForm({
    initial: { name: category.name ?? "", description: category.description ?? "" },
    validate: (values) =>
      collect({
        name: checkLength("name", values.name, 2, 100),
        description: checkLength("description", values.description, 0, 300),
      }),
    onSubmit: async (values) => {
      if (isNew) await api.post("/categories", values);
      else await api.put(`/categories/${category.id}`, values);
      toast.success(isNew ? "Category added" : "Changes saved");
      onSaved();
      onClose();
    },
  });

  return (
    <Modal title={isNew ? "Add category" : "Edit category"} onClose={onClose}>
      <form noValidate className="space-y-4" onSubmit={handleSubmit}>
        <FormError message={formError} />
        <Field label="Name" {...field("name")} />
        <Field
          label="Description (optional)"
          as="textarea"
          rows={3}
          {...field("description")}
        />
        <div className="modal-action">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <SubmitButton submitting={submitting}>
            {isNew ? "Add category" : "Save changes"}
          </SubmitButton>
        </div>
      </form>
    </Modal>
  );
}
