
import { useEffect, useState } from "react";

import DashboardLayout from "../layouts/DashboardLayout";
import { getAdminDashboard } from "../services/dashboardService";
import { updateTicketStatus } from "../services/ticketService";
import { StatusBadge, StatCard } from "./Dashboard";

function AdminDashboard({ user }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const loadDashboard = async () => {
    try {
      setError("");

      const response = await getAdminDashboard();
      setData(response);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load admin dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleStatusChange = async (ticketId, status) => {
    try {
      setUpdatingId(ticketId);

      await updateTicketStatus(ticketId, { status });

      await loadDashboard();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update ticket"
      );
    } finally {
      setUpdatingId("");
    }
  };

  const stats = data?.statistics || {};

  return (
<DashboardLayout
  title="Admin Dashboard"
  user={user}
  isAdmin
>
      <div className="welcome-section">
        <div>
          <h1>Welcome, Administrator! 👋</h1>
          <p>Monitor and manage support tickets across OpsDesk.</p>
        </div>

        <button
          className="secondary-button"
          onClick={loadDashboard}
        >
          ↻ Refresh
        </button>
      </div>

      {loading ? (
        <p>Loading admin dashboard...</p>
      ) : error && !data ? (
        <p className="error-text">{error}</p>
      ) : (
        <>
          <div className="stats-grid">
            <StatCard title="Total Tickets" value={stats.total} color="purple" />
            <StatCard title="Open" value={stats.open} color="red" />
            <StatCard title="In Progress" value={stats.inProgress} color="orange" />
            <StatCard title="Resolved" value={stats.resolved} color="green" />
          </div>

         <div className="content-card" id="tickets">
  <div className="card-heading">
              <div>
                <h2>Recent Support Tickets</h2>
                <p>Review tickets and update their progress.</p>
              </div>
            </div>

            {error && (
              <div className="error-message">{error}</div>
            )}

            {data?.recentTickets?.length ? (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Requested By</th>
                      <th>Category</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Update Status</th>
                    </tr>
                  </thead>

                  <tbody>
                    {data.recentTickets.map((ticket) => (
                      <tr key={ticket._id}>
                        <td>{ticket.title}</td>

                        <td>
                          {ticket.createdBy?.name || "Unknown"}
                        </td>

                        <td>{ticket.category}</td>

                        <td>{ticket.priority}</td>

                        <td>
                          <StatusBadge status={ticket.status} />
                        </td>

                        <td>
                          <select
                            value={ticket.status}
                            disabled={updatingId === ticket._id}
                            onChange={(e) =>
                              handleStatusChange(
                                ticket._id,
                                e.target.value
                              )
                            }
                          >
                            <option value="Open">Open</option>
                            <option value="In Progress">
                              In Progress
                            </option>
                            <option value="Resolved">
                              Resolved
                            </option>
                          </select>

                          {updatingId === ticket._id && (
                            <small> Updating...</small>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="empty-state">
                <h3>No tickets available</h3>
                <p>New support tickets will appear here.</p>
              </div>
            )}
          </div>

          <div className="content-card">
            <h3>Tickets by Category</h3>

            {data.categoryStats?.length ? (
              <div className="category-list">
                {data.categoryStats.map((item) => (
                  <div className="category-row" key={item._id}>
                    <span>{item._id}</span>
                    <strong>{item.count}</strong>
                  </div>
                ))}
              </div>
            ) : (
              <p>No category data available.</p>
            )}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}

export default AdminDashboard;
