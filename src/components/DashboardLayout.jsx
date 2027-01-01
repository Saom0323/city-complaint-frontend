import { startTransition, useState } from "react";
import toast from "react-hot-toast";
import { FiFileText, FiGrid, FiLogOut, FiMenu, FiPlusCircle, FiTag, FiUsers } from "react-icons/fi";
import { NavLink, Outlet, useNavigate } from "react-router";

import { useAuth } from "../context/AuthContext";
import ConfirmModal from "./ConfirmModal";
import Logo from "./Logo";

const USER_LINKS = [
  { to: "/dashboard", label: "Dashboard", icon: FiGrid },
  { to: "/complaints", label: "My complaints", icon: FiFileText },
  { to: "/complaints/new", label: "New complaint", icon: FiPlusCircle },
];

const ADMIN_LINKS = [
  { to: "/dashboard", label: "Dashboard", icon: FiGrid },
  { to: "/complaints", label: "All complaints", icon: FiFileText },
  { to: "/admin/categories", label: "Categories", icon: FiTag },
  { to: "/admin/users", label: "Users", icon: FiUsers },
];

export default function DashboardLayout() {
  const { user, isAdmin, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const navigate = useNavigate();
  const closeMenu = () => setMenuOpen(false);

  function handleLogout() {
    // Both in one step, otherwise ProtectedRoute sends the user to the login page first.
    startTransition(() => {
      navigate("/");
      logout();
    });
    toast.success("You are logged out");
  }

  return (
    <div className="drawer lg:drawer-open">
      <input
        id="menu"
        type="checkbox"
        className="drawer-toggle"
        aria-label="Open menu"
        checked={menuOpen}
        onChange={(event) => setMenuOpen(event.target.checked)}
      />
      <div className="drawer-content flex min-h-screen min-w-0 flex-col bg-base-200">
        <header className="flex items-center gap-2 border-b border-base-300 bg-base-100 px-4 py-2 lg:hidden">
          <label htmlFor="menu" className="btn btn-square btn-ghost">
            <FiMenu className="size-5" aria-hidden />
          </label>
          <Logo />
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <div className="drawer-side z-20">
        <label htmlFor="menu" className="drawer-overlay" aria-label="Close menu" />
        <aside className="flex min-h-full w-64 flex-col bg-primary p-4 text-primary-content">
          <Logo />
          <nav className="mt-8 flex flex-1 flex-col gap-1">
            {(isAdmin ? ADMIN_LINKS : USER_LINKS).map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-field px-3 py-2 ${
                    isActive ? "bg-white font-semibold text-primary" : "hover:bg-white/15"
                  }`
                }
              >
                <Icon aria-hidden /> {label}
              </NavLink>
            ))}
          </nav>
          <div className="border-t border-white/30 pt-4">
            <p className="truncate font-semibold">{user.full_name}</p>
            <p className="truncate text-sm">{isAdmin ? "Admin" : user.email}</p>
            <button
              type="button"
              className="mt-3 flex w-full cursor-pointer items-center gap-3 rounded-field px-3 py-2 hover:bg-white/15"
              onClick={() => setConfirmLogout(true)}
            >
              <FiLogOut aria-hidden /> Log out
            </button>
          </div>
        </aside>
      </div>

      {confirmLogout && (
        <ConfirmModal
          title="Log out?"
          confirmLabel="Log out"
          onConfirm={handleLogout}
          onClose={() => setConfirmLogout(false)}
        >
          You need your password to log in again.
        </ConfirmModal>
      )}
    </div>
  );
}
