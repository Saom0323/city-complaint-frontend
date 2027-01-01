import toast from "react-hot-toast";

import api from "../api/client";
import useForm from "../hooks/useForm";
import { statusOptions } from "../utils/complaints";
import { checkLength, collect } from "../utils/validation";
import Field, { FormError, SubmitButton } from "./Field";
import Modal from "./Modal";

/** Admins change the status of a complaint here, with a note for the citizen. */
export default function StatusForm({ complaint, onUpdated }) {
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
  );
}

/** The same form in a modal, for lists. */
export function StatusModal({ complaint, onUpdated, onClose }) {
  return (
    <Modal title={complaint.title} onClose={onClose}>
      <StatusForm
        complaint={complaint}
        onUpdated={(updated) => {
          onUpdated(updated);
          onClose();
        }}
      />
    </Modal>
  );
}
