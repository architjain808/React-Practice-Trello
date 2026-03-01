import { NavLink } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../store/store";
import { logout } from "../features/auth/authSlice";

const Sidebar = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
  };

  return (
    <aside className="sidebar">
      <nav
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "10px",
          height: "100%",
        }}
      >
        <NavLink to="/" className="nav-link">
          Dashboard
        </NavLink>
        <NavLink to="/app/projects" className="nav-link">
          My Projects
        </NavLink>
        {user?.role === "admin" && (
          <NavLink to="/admin" className="nav-link">
            Admin
          </NavLink>
        )}
        <div style={{ marginTop: "auto" }}>
          <button
            onClick={handleLogout}
            style={{ width: "100%", padding: "8px" }}
          >
            Logout
          </button>
        </div>
      </nav>
    </aside>
  );
};

export default Sidebar;
