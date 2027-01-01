import { useState } from "react";
import toast from "react-hot-toast";

import { getErrorMessage } from "../api/client";
import Modal from "./Modal";

/** Ask before an action. Shows a toast if the action fails. */
export default function ConfirmModal({ title, children, confirmLabel, onConfirm, onClose }) {
  const [working, setWorking] = useState(false);

  async function confirm() {
    setWorking(true);
    try {
      await onConfirm();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
    onClose();
  }

  return (
    <Modal title={title} onClose={onClose}>
      <p>{children}</p>
      <div className="modal-action">
        <button type="button" className="btn btn-ghost" onClick={onClose}>
          Cancel
        </button>
        <button type="button" className="btn btn-error" disabled={working} onClick={confirm}>
          {confirmLabel}
        </button>
      </div>
    </Modal>
  );
}
