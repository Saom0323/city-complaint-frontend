import { useState } from "react";
import toast from "react-hot-toast";

import api from "../api/client";
import ConfirmModal from "../components/ConfirmModal";
import Field, { FormError, SubmitButton } from "../components/Field";
import { FilterSelect, SearchBox, SortSelect } from "../components/Filters";
import ListPage from "../components/ListPage";
import Modal from "../components/Modal";
import PageHeader from "../components/PageHeader";
import RowActions from "../components/RowActions";
import { useAuth } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import useListParams from "../hooks/useListParams";
import { formatDate } from "../utils/complaints";
import { checkLength, collect } from "../utils/validation";

const ROLE_OPTIONS = [
  { value: "user", label: "User" },
  { value: "admin", label: "Admin" },
];
const ACTIVE_OPTIONS = [
  { value: "true", label: "Active" },
  { value: "false", label: "Disabled" },
];
const SORT_OPTIONS = [
  { value: "created_at:desc", label: "Newest first" },
  { value: "created_at:asc", label: "Oldest first" },
  { value: "full_name:asc", label: "Name, A to Z" },
  { value: "full_name:desc", label: "Name, Z to A" },
];

export default function Users() {
  const { user: currentUser } = useAuth();
  const filters = useListParams({
    search: "",
    role: "",
    is_active: "",
    sort_by: "created_at",
    order: "desc",
  });
  const { params, query, update } = filters;
  const list = useFetch("/users", query);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  async function deleteUser() {
    await api.delete(`/users/${deleting.id}`);
    toast.success("User deleted");
    list.reload();
  }

  const columns = [
    {
      header: "Name",
      cell: (item) => (
        <>
          <span className="font-semibold">{item.full_name}</span>
          <span className="block text-sm">{item.username}</span>
        </>
      ),
    },
    { header: "Email", cell: (item) => <span className="break-all">{item.email}</span> },
    { header: "Role", cell: (item) => (item.role === "admin" ? "Admin" : "User") },
    {
      header: "Account",
      cell: (item) =>
        item.is_active ? "Active" : <span className="font-semibold text-error">Disabled</span>,
    },
    { header: "Joined", cell: (item) => formatDate(item.created_at) },
    {
      header: "Actions",
      cell: (item) =>
        item.id === currentUser.id ? (
          "Your account"
        ) : (
          <RowActions
            name={item.full_name}
            onEdit={() => setEditing(item)}
            onDelete={() => setDeleting(item)}
          />
        ),
    },
  ];

  return (
    <>
      <PageHeader title="Users" />
      <div className="rounded-box border border-base-300 bg-base-100">
        <div className="space-y-3 border-b border-base-300 p-4">
          <SearchBox
            value={params.search}
            placeholder="Search by name, username or email"
            onSearch={(search) => update({ search })}
          />
          <div className="grid gap-3 sm:grid-cols-3">
            <FilterSelect
              label="Role"
              all="All"
              value={params.role}
              options={ROLE_OPTIONS}
              onChange={(role) => update({ role })}
            />
            <FilterSelect
              label="Account"
              all="All"
              value={params.is_active}
              options={ACTIVE_OPTIONS}
              onChange={(is_active) => update({ is_active })}
            />
            <SortSelect params={params} options={SORT_OPTIONS} update={update} />
          </div>
        </div>
        <ListPage list={list} filters={filters} columns={columns} />
      </div>

      {editing && (
        <UserModal user={editing} onSaved={list.reload} onClose={() => setEditing(null)} />
      )}
      {deleting && (
        <ConfirmModal
          title={`Delete ${deleting.full_name}?`}
          confirmLabel="Delete user"
          onConfirm={deleteUser}
          onClose={() => setDeleting(null)}
        >
          All of their complaints will be deleted too. To only block them, edit the account
          and disable it.
        </ConfirmModal>
      )}
    </>
  );
}

function UserModal({ user, onSaved, onClose }) {
  const { field, formError, submitting, handleSubmit } = useForm({
    initial: {
      full_name: user.full_name,
      role: user.role,
      is_active: String(user.is_active),
    },
    validate: (values) =>
      collect({ full_name: checkLength("name", values.full_name, 2, 100) }),
    onSubmit: async (values) => {
      const body = { ...values, is_active: values.is_active === "true" };
      await api.put(`/users/${user.id}`, body);
      toast.success("Changes saved");
      onSaved();
      onClose();
    },
  });

  return (
    <Modal title={`Edit ${user.username}`} onClose={onClose}>
      <form noValidate className="space-y-4" onSubmit={handleSubmit}>
        <FormError message={formError} />
        <Field label="Full name" {...field("full_name")} />
        <Field label="Role" as="select" options={ROLE_OPTIONS} {...field("role")} />
        <Field
          label="Account"
          as="select"
          options={ACTIVE_OPTIONS}
          hint="A disabled user is logged out and cannot log in"
          {...field("is_active")}
        />
        <div className="modal-action">
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Cancel
          </button>
          <SubmitButton submitting={submitting}>Save changes</SubmitButton>
        </div>
      </form>
    </Modal>
  );
}
