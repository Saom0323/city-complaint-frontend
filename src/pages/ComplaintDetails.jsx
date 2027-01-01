import { useState } from "react";
import toast from "react-hot-toast";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { Link, useNavigate, useParams } from "react-router";

import api from "../api/client";
import { NumberPlate, PriorityLabel, StatusBadge } from "../components/Badges";
import ConfirmModal from "../components/ConfirmModal";
import Field, { FormError, SubmitButton } from "../components/Field";
import PageHeader from "../components/PageHeader";
import { ErrorState, Loading } from "../components/States";
import Timeline from "../components/Timeline";
import { useAuth } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import { formatDateTime, statusOptions } from "../utils/complaints";
import { checkLength, collect } from "../utils/validation";

export default function ComplaintDetails() {
  const { id } = useParams();
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const { data: complaint, error, reload, setData } = useFetch(`/complaints/${id}`);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!complaint) return <Loading />;

  const canChange = isAdmin || complaint.status === "pending";

  async function deleteComplaint() {
    await api.delete(`/complaints/${id}`);
    toast.success("Complaint deleted");
    navigate("/complaints", { replace: true });
  }

  return (
    <>
      <PageHeader
        title={complaint.title}
        parents={[{ to: "/complaints", label: isAdmin ? "All complaints" : "My complaints" }]}
      >
        {canChange && (
          <div className="flex gap-2">
            <Link to={`/complaints/${id}/edit`} className="btn btn-outline btn-primary">
              <FiEdit2 aria-hidden /> Edit
            </Link>
            <button
              type="button"
              className="btn btn-outline btn-error"
              onClick={() => setConfirmDelete(true)}
            >
              <FiTrash2 aria-hidden /> Delete
            </button>
          </div>
        )}
      </PageHeader>

      <div className="grid items-start gap-6 lg:grid-cols-[3fr_2fr]">
        <section className="min-w-0 rounded-box border border-base-300 bg-base-100 p-5">
          <div className="flex items-center gap-4">
            <NumberPlate id={complaint.id} large />
            <div className="min-w-0">
              <StatusBadge status={complaint.status} />
              <p className="break-words">{complaint.location}</p>
            </div>
          </div>
          <p className="my-6 max-w-prose break-words whitespace-pre-line">
            {complaint.description}
          </p>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-base-300 pt-4">
            <dt>Category</dt>
            <dd>{complaint.category.name}</dd>
            <dt>Priority</dt>
            <dd>
              <PriorityLabel priority={complaint.priority} />
            </dd>
            <dt>Reported by</dt>
            <dd>{complaint.user.full_name}</dd>
            <dt>Reported</dt>
            <dd>{formatDateTime(complaint.created_at)}</dd>
            <dt>Last change</dt>
            <dd>{formatDateTime(complaint.updated_at)}</dd>
          </dl>
        </section>

        <div className="min-w-0 space-y-6">
          <section className="rounded-box border border-base-300 bg-base-100 p-5">
            <h2 className="mb-4 text-xl">Progress</h2>
            <Timeline updates={complaint.updates} />
          </section>
          {isAdmin && (
            <StatusForm
              key={complaint.updates.length}
              complaint={complaint}
              onUpdated={setData}
            />
          )}
        </div>
      </div>

      {confirmDelete && (
        <ConfirmModal
          title="Delete this complaint?"
          confirmLabel="Delete complaint"
          onConfirm={deleteComplaint}
          onClose={() => setConfirmDelete(false)}
        >
          The complaint and its history will be removed. This cannot be undone.
        </ConfirmModal>
      )}
    </>
  );
}

function StatusForm({ complaint, onUpdated }) {
  const { field, formError, submitting, handleSubmit } = useForm({
    initial: { status: complaint.status, note: "" },
    validate: ({ status, note }) =>
      collect({
        status:
          status === complaint.status &&
          !note.trim() &&
          "Choose a new status, or write a note to keep this one",
        note: checkLength("note", note, 0, 500),
      }),
    onSubmit: async (values) => {
      const { data } = await api.patch(`/complaints/${complaint.id}/status`, values);
      toast.success("Progress updated");
      onUpdated(data);
    },
  });

  return (
    <section className="rounded-box border border-base-300 bg-base-100 p-5">
      <h2 className="mb-4 text-xl">Update progress</h2>
      <form noValidate className="space-y-4" onSubmit={handleSubmit}>
        <FormError message={formError} />
        <Field label="Status" as="select" options={statusOptions} {...field("status")} />
        <Field
          label="Note for the citizen (optional)"
          as="textarea"
          rows={3}
          {...field("note")}
        />
        <SubmitButton submitting={submitting}>Update progress</SubmitButton>
      </form>
    </section>
  );
}
