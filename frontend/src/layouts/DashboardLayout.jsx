import { NavLink, useNavigate } from "react-router-dom";
import { logoutUser } from "../services/authService";

function DashboardLayout({ children, title, user, isAdmin = false }) {
  const navigate = useNavigate();

  const displayName = user?.name || user?.email || "User";

  const avatarLetter = displayName.charAt(0).toUpperCase();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const links = isAdmin
    ? [
        {
          name: "Dashboard",
          path: "/admin/dashboard",
          icon: "▦",
        },
        {
          name: "Tickets",
          path: "/admin/dashboard#tickets",
          icon: "▤",
        },
      ]
    : [
        { name: "Dashboard", path: "/dashboard", icon: "▦" },
        { name: "My Tickets", path: "/tickets", icon: "▤" },
        { name: "Create Ticket", path: "/tickets/create", icon: "+" },
      ];

  return (
    <div className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <span className="brand-symbol">♧</span>
          <span>OpsDesk</span>
        </div>

        <nav className="sidebar-nav">
          {links.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              end
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <span>{link.icon}</span>
              {link.name}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-user">
            <div className="user-avatar">{avatarLetter}</div>

            <div>
              <strong>{displayName}</strong>
              <small>{isAdmin ? "Administrator" : "User"}</small>
            </div>
          </div>

          <button className="logout-button" onClick={handleLogout}>
            ↪ Logout
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>{title}</h2>
            <p>OpsDesk IT Support Platform</p>
          </div>

          <div className="header-profile">
            <span className="user-avatar">{avatarLetter}</span>
            <span>{displayName}</span>
          </div>
        </header>

        <section className="dashboard-content">{children}</section>
      </main>
    </div>
  );
}

export default DashboardLayout;
