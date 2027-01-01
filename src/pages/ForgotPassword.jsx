import { useState } from "react";
import { Link } from "react-router";

import api from "../api/client";
import AuthCard from "../components/AuthCard";
import Field, { FormError, SubmitButton } from "../components/Field";
import useForm from "../hooks/useForm";
import { checkEmail, collect } from "../utils/validation";

export default function ForgotPassword() {
  const [sentTo, setSentTo] = useState(null);
  const { field, formError, submitting, handleSubmit } = useForm({
    initial: { email: "" },
    validate: (values) => collect({ email: checkEmail(values.email) }),
    onSubmit: async ({ email }) => {
      await api.post("/auth/forgot-password", { email: email.trim() });
      setSentTo(email.trim());
    },
  });

  if (sentTo) {
    return (
      <AuthCard title="Check your email">
        <p role="status">
          If {sentTo} is registered, a link to choose a new password is on its way. It works
          for 15 minutes.
        </p>
        <Link to="/login" className="btn btn-primary mt-6 w-full">
          Back to login
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      title="Forgot your password?"
      text="Enter the email of your account to get a link for a new password."
    >
      <form noValidate className="space-y-4" onSubmit={handleSubmit}>
        <FormError message={formError} />
        <Field label="Email" type="email" autoComplete="email" {...field("email")} />
        <SubmitButton submitting={submitting} className="w-full">
          Send link
        </SubmitButton>
      </form>
      <p className="mt-6">
        <Link to="/login" className="link">
          Back to login
        </Link>
      </p>
    </AuthCard>
  );
}
