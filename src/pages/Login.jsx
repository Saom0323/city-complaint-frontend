import toast from "react-hot-toast";
import { Link, useLocation } from "react-router";

import AuthCard from "../components/AuthCard";
import Field, { FormError, SubmitButton } from "../components/Field";
import { useAuth } from "../context/AuthContext";
import useForm from "../hooks/useForm";
import { collect } from "../utils/validation";

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const { field, formError, submitting, handleSubmit } = useForm({
    initial: { username: location.state?.username ?? "", password: "" },
    validate: (values) =>
      collect({
        username: !values.username.trim() && "Enter your username or email",
        password: !values.password && "Enter your password",
      }),
    // GuestRoute opens the right page as soon as the user is set.
    onSubmit: async ({ username, password }) => {
      const user = await login(username.trim(), password);
      toast.success(`Welcome, ${user.full_name}`);
    },
  });

  return (
    <AuthCard title="Log in">
      <form noValidate className="space-y-4" onSubmit={handleSubmit}>
        <FormError message={formError} />
        <Field label="Username or email" autoComplete="username" {...field("username")} />
        <Field
          label="Password"
          type="password"
          autoComplete="current-password"
          {...field("password")}
        />
        <SubmitButton submitting={submitting} className="w-full">
          Log in
        </SubmitButton>
      </form>
      <div className="mt-6 flex flex-wrap justify-between gap-2">
        <Link to="/forgot-password" className="link">
          Forgot your password?
        </Link>
        <Link to="/signup" state={location.state} className="link">
          Create an account
        </Link>
      </div>
    </AuthCard>
  );
}
