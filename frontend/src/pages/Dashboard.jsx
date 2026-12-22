import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import { getUserDashboard } from "../services/dashboardService";

function Dashboard({ user }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const response = await getUserDashboard();
        setData(response);
      } catch (err) {
        setError(err.response?.data?.message || "Unable to load dashboard");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const stats = data?.statistics || {};

  return (
    <DashboardLayout title="User Dashboard" user={user}>
      <div className="welcome-section">
        <div>
          <h1>Welcome Back, {user?.name || "User"}! 👋</h1>
          <p>Here's your support summary and recent activity.</p>
        </div>

        <Link to="/tickets/create" className="primary-link">
          + Create New Ticket
        </Link>
      </div>

      {loading ? (
        <p>Loading dashboard...</p>
      ) : error ? (
        <p className="error-text">{error}</p>
      ) : (
        <>
          <div className="stats-grid">
            <StatCard title="My Tickets" value={stats.total} color="purple" />
            <StatCard title="Open" value={stats.open} color="red" />
            <StatCard
              title="In Progress"
              value={stats.inProgress}
              color="orange"
            />
            <StatCard title="Resolved" value={stats.resolved} color="green" />
          </div>

          <div className="content-card">
            <div className="card-heading">
              <h3>Recent Tickets</h3>
              <Link to="/tickets">View All →</Link>
            </div>

            {data.recentTickets?.length ? (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Priority</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {data.recentTickets.map((ticket) => (
                      <tr key={ticket._id}>
                        <td>
                          <Link to={`/tickets/${ticket._id}`}>
                            {ticket.title}
                          </Link>
                        </td>
                        <td>{ticket.category}</td>
                        <td>{ticket.priority}</td>
                        <td>
                          <StatusBadge status={ticket.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <h3>No tickets yet</h3>
                <p>Create your first support ticket to get started.</p>
                <Link to="/tickets/create" className="primary-link">
                  Create Ticket
                </Link>
              </div>
            )}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export function StatCard({ title, value, color }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${color}`}>▦</div>
      <div>
        <p>{title}</p>
        <h2>{value ?? 0}</h2>
      </div>
    </div>
  );
}

export function StatusBadge({ status }) {
  const className = status?.toLowerCase().replace(/\s+/g, "-");

  return <span className={`status-badge ${className}`}>{status}</span>;
}

export default Dashboard;
