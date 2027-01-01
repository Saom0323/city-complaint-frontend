import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router";

import api from "../api/client";
import AuthCard from "../components/AuthCard";
import Field, { FormError, SubmitButton } from "../components/Field";
import { useAuth } from "../context/AuthContext";
import useForm from "../hooks/useForm";
import { checkPassword, checkRepeat, collect } from "../utils/validation";

export default function ResetPassword() {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const token = new URLSearchParams(location.hash.slice(1)).get("token");
  const { field, formError, submitting, handleSubmit } = useForm({
    initial: { password: "", repeat: "" },
    validate: (values) =>
      collect({
        password: checkPassword(values.password),
        repeat: checkRepeat(values.password, values.repeat),
      }),
    onSubmit: async ({ password }) => {
      await api.post("/auth/reset-password", { token, new_password: password });
      logout(); // the old session no longer works
      toast.success("Password changed. Log in with the new one.");
      navigate("/login");
    },
  });

  if (!token) {
    return (
      <AuthCard title="This link is not complete">
        <p>Open the link from your email again, or ask for a new one.</p>
        <Link to="/forgot-password" className="btn btn-primary mt-6 w-full">
          Get a new link
        </Link>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Choose a new password">
      <form noValidate className="space-y-4" onSubmit={handleSubmit}>
        <FormError message={formError} />
        <Field
          label="New password"
          type="password"
          autoComplete="new-password"
          hint="At least 6 characters"
          {...field("password")}
        />
        <Field
          label="Repeat password"
          type="password"
          autoComplete="new-password"
          {...field("repeat")}
        />
        <SubmitButton submitting={submitting} className="w-full">
          Save password
        </SubmitButton>
      </form>
    </AuthCard>
  );
}
