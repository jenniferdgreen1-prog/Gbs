import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? "bg-brand-600 text-white" : "text-brand-800 hover:bg-brand-100"
  }`;

export default function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav className="bg-white border-b border-brand-100 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 py-2 flex flex-wrap items-center justify-between min-h-14 gap-2">
        <NavLink to="/" className="font-semibold text-brand-700 text-lg">
          Home ABA
        </NavLink>
        {user && (
          <div className="flex flex-wrap gap-1">
            <NavLink to="/children" className={linkClass}>
              Children
            </NavLink>
            <NavLink to="/routines" className={linkClass}>
              Routines
            </NavLink>
            <NavLink to="/progress" className={linkClass}>
              Progress
            </NavLink>
            <NavLink to="/reminders" className={linkClass}>
              Reminders
            </NavLink>
          </div>
        )}
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="text-sm text-brand-700 hidden sm:inline">Hi, {user.name}</span>
              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="text-sm px-3 py-1.5 rounded-md border border-brand-300 hover:bg-brand-100"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={linkClass}>
                Log in
              </NavLink>
              <NavLink to="/register" className={linkClass}>
                Sign up
              </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
