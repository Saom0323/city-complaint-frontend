import { Route, Routes } from "react-router";

import DashboardLayout from "./components/DashboardLayout";
import { GuestRoute, ProtectedRoute } from "./components/ProtectedRoute";
import PublicLayout from "./components/PublicLayout";
import Categories from "./pages/Categories";
import ComplaintDetails from "./pages/ComplaintDetails";
import ComplaintForm from "./pages/ComplaintForm";
import Complaints from "./pages/Complaints";
import Dashboard from "./pages/Dashboard";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import ResetPassword from "./pages/ResetPassword";
import Signup from "./pages/Signup";
import Users from "./pages/Users";

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="reset-password" element={<ResetPassword />} />
        <Route element={<GuestRoute />}>
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="forgot-password" element={<ForgotPassword />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="complaints/:id" element={<ComplaintDetails />} />
          <Route path="complaints/:id/edit" element={<ComplaintForm />} />
          <Route element={<ProtectedRoute role="user" />}>
            <Route path="complaints/new" element={<ComplaintForm />} />
          </Route>
          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="admin/categories" element={<Categories />} />
            <Route path="admin/users" element={<Users />} />
          </Route>
        </Route>
      </Route>
    </Routes>
  );
}
