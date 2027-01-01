import { FiCheckCircle, FiClock, FiTool, FiXCircle } from "react-icons/fi";

export const STATUSES = {
  pending: {
    icon: FiClock,
    label: "Pending",
    color: "bg-warning",
    text: "text-warning-content",
  },
  in_progress: {
    icon: FiTool,
    label: "In progress",
    color: "bg-info",
    text: "text-info-content",
  },
  resolved: {
    icon: FiCheckCircle,
    label: "Resolved",
    color: "bg-success",
    text: "text-success-content",
  },
  rejected: {
    icon: FiXCircle,
    label: "Rejected",
    color: "bg-error",
    text: "text-error-content",
  },
};

export const PRIORITIES = { low: "Low", medium: "Medium", high: "High" };

export const statusOptions = Object.entries(STATUSES).map(([value, { label }]) => ({
  value,
  label,
}));

export const priorityOptions = Object.entries(PRIORITIES).map(([value, label]) => ({
  value,
  label,
}));

// The whole site uses Bangladesh time, like the date filter in the backend.
const timeZone = "Asia/Dhaka";
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone });
const dateTimeFormat = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone,
});

export const formatDate = (value) => dateFormat.format(new Date(value));
export const formatDateTime = (value) => dateTimeFormat.format(new Date(value));
