
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import { getTickets } from "../services/ticketService";
import { StatusBadge } from "./Dashboard";

function MyTickets({ user }) {
  const location = useLocation();

  const [tickets, setTickets] = useState([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(
    location.state?.message || ""
  );

  useEffect(() => {
    const loadTickets = async () => {
      try {
        setLoading(true);

        const response = await getTickets({
          status: status || undefined,
          page: 1,
          limit: 50,
        });

        setTickets(response.tickets || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load tickets"
        );
      } finally {
        setLoading(false);
      }
    };

    loadTickets();
  }, [status]);

  return (
 <DashboardLayout title="My Tickets" user={user}>
      <div className="content-card">
        <div className="card-heading">
          <div>
            <h2>My Support Tickets</h2>
            <p>Track the progress of your reported issues.</p>
          </div>

          <Link to="/tickets/create" className="primary-link">
            + Create Ticket
          </Link>
        </div>

        {message && (
          <div className="success-message">{message}</div>
        )}

        <div className="filter-row">
          <label htmlFor="ticket-status">Filter by status:</label>

          <select
            id="ticket-status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="">All Tickets</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </div>

        {loading ? (
          <p>Loading tickets...</p>
        ) : error ? (
          <p className="error-text">{error}</p>
        ) : tickets.length === 0 ? (
          <div className="empty-state">
            <h3>No tickets found</h3>
            <p>Your submitted tickets will appear here.</p>
          </div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Ticket ID</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket._id}>
                    <td>{ticket._id.slice(-6).toUpperCase()}</td>
                    <td>{ticket.title}</td>
                    <td>{ticket.category}</td>
                    <td>{ticket.priority}</td>
                    <td><StatusBadge status={ticket.status} /></td>
                    <td>
                      <Link to={`/tickets/${ticket._id}`}>
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default MyTickets;
