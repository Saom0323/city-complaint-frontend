import toast from "react-hot-toast";
import { Navigate, useNavigate, useParams } from "react-router";

import api from "../api/client";
import Field, { FormError, SubmitButton } from "../components/Field";
import PageHeader from "../components/PageHeader";
import { EmptyState, ErrorState, Loading } from "../components/States";
import { useAuth } from "../context/AuthContext";
import useFetch from "../hooks/useFetch";
import useForm from "../hooks/useForm";
import { priorityOptions } from "../utils/complaints";
import { checkLength, collect } from "../utils/validation";

/** One page for both: /complaints/new and /complaints/:id/edit. */
export default function ComplaintForm() {
  const { id } = useParams();
  return id ? <EditComplaint id={id} /> : <NewComplaint />;
}

function NewComplaint() {
  const navigate = useNavigate();

  async function create(values) {
    const { data } = await api.post("/complaints", values);
    toast.success(`Complaint ${data.id} sent`);
    navigate(`/complaints/${data.id}`);
  }

  return (
    <>
      <PageHeader
        title="Report a problem"
        parents={[{ to: "/complaints", label: "My complaints" }]}
      />
      <Form
        initial={{
          title: "",
          description: "",
          location: "",
          category_id: "",
          priority: "medium",
        }}
        submitLabel="Send complaint"
        onSubmit={create}
      />
    </>
  );
}

function EditComplaint({ id }) {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const { data: complaint, error, reload } = useFetch(`/complaints/${id}`);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!complaint) return <Loading />;
  if (!isAdmin && complaint.status !== "pending") {
    return <Navigate to={`/complaints/${id}`} replace />;
  }

  async function save(values) {
    await api.put(`/complaints/${id}`, values);
    toast.success("Changes saved");
    navigate(`/complaints/${id}`);
  }

  return (
    <>
      <PageHeader
        title="Edit complaint"
        parents={[
          { to: "/complaints", label: isAdmin ? "All complaints" : "My complaints" },
          { to: `/complaints/${id}`, label: `Complaint ${id}` },
        ]}
      />
      <Form
        initial={{
          title: complaint.title,
          description: complaint.description,
          location: complaint.location,
          category_id: String(complaint.category.id),
          priority: complaint.priority,
        }}
        submitLabel="Save changes"
        onSubmit={save}
      />
    </>
  );
}

function Form({ initial, submitLabel, onSubmit }) {
  const categories = useFetch("/categories", { page_size: 100 });
  const { field, formError, submitting, handleSubmit } = useForm({
    initial,
    validate: (values) =>
      collect({
        title: checkLength("title", values.title, 5, 150),
        category_id: !values.category_id && "Choose a category",
        location: checkLength("location", values.location, 3, 200),
        description: checkLength("description", values.description, 10, 3000),
      }),
    onSubmit: (values) => onSubmit({ ...values, category_id: Number(values.category_id) }),
  });

  if (categories.error) {
    return <ErrorState message={categories.error} onRetry={categories.reload} />;
  }
  if (!categories.data) return <Loading />;
  if (categories.data.total === 0) {
    return (
      <EmptyState title="There are no categories yet">
        <p>An admin has to add one before complaints can be sent.</p>
      </EmptyState>
    );
  }

  const categoryOptions = [
    { value: "", label: "Choose a category" },
    ...categories.data.items.map(({ id, name }) => ({ value: String(id), label: name })),
  ];

  return (
    <form
      noValidate
      className="max-w-2xl space-y-4 rounded-box border border-base-300 bg-base-100 p-5"
      onSubmit={handleSubmit}
    >
      <FormError message={formError} />
      <Field label="What is the problem?" hint="A short title" {...field("title")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Category"
          as="select"
          options={categoryOptions}
          {...field("category_id")}
        />
        <Field
          label="Priority"
          as="select"
          options={priorityOptions}
          {...field("priority")}
        />
      </div>
      <Field
        label="Where is it?"
        hint="Road, area, or a place nearby"
        {...field("location")}
      />
      <Field
        label="Describe it"
        as="textarea"
        rows={6}
        hint="What happened, and since when?"
        {...field("description")}
      />
      <SubmitButton submitting={submitting}>{submitLabel}</SubmitButton>
    </form>
  );
}
