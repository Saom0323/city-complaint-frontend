import toast from "react-hot-toast";
import { Link, useLocation, useNavigate } from "react-router";

import api from "../api/client";
import AuthCard from "../components/AuthCard";
import Field, { FormError, SubmitButton } from "../components/Field";
import useForm from "../hooks/useForm";
import {
  checkEmail,
  checkLength,
  checkPassword,
  checkRepeat,
  checkUsername,
  collect,
} from "../utils/validation";

export default function Signup() {
  const navigate = useNavigate();
  const location = useLocation();
  const { field, formError, submitting, handleSubmit } = useForm({
    initial: { full_name: "", username: "", email: "", password: "", repeat: "" },
    validate: (values) =>
      collect({
        full_name: checkLength("name", values.full_name, 2, 100),
        username: checkUsername(values.username),
        email: checkEmail(values.email),
        password: checkPassword(values.password),
        repeat: checkRepeat(values.password, values.repeat),
      }),
    onSubmit: async ({ full_name, username, email, password }) => {
      const body = { full_name, username: username.trim(), email: email.trim(), password };
      await api.post("/auth/signup", body);
      toast.success("Account created. Log in to continue.");
      navigate("/login", { state: { ...location.state, username: body.username } });
    },
  });

  return (
    <AuthCard title="Create an account">
      <form noValidate className="space-y-4" onSubmit={handleSubmit}>
        <FormError message={formError} />
        <Field label="Full name" autoComplete="name" {...field("full_name")} />
        <Field label="Username" autoComplete="username" {...field("username")} />
        <Field label="Email" type="email" autoComplete="email" {...field("email")} />
        <Field
          label="Password"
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
          Create account
        </SubmitButton>
      </form>
      <p className="mt-6">
        Already have an account?{" "}
        <Link to="/login" state={location.state} className="link">
          Log in
        </Link>
      </p>
    </AuthCard>
  );
}
