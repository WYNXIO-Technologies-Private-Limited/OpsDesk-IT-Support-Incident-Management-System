
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import { getTicketById } from "../services/ticketService";
import { StatusBadge } from "./Dashboard";

function TicketDetails({ user }) {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadTicket = async () => {
      try {
        const response = await getTicketById(id);
        setTicket(response.ticket);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load ticket details"
        );
      } finally {
        setLoading(false);
      }
    };

    loadTicket();
  }, [id]);

  return (
<DashboardLayout title="Ticket Details" user={user}>
      <div className="content-card">
        <Link to="/tickets" className="back-link">
          ← Back to My Tickets
        </Link>

        {loading ? (
          <p>Loading ticket...</p>
        ) : error ? (
          <p className="error-text">{error}</p>
        ) : ticket ? (
          <div className="ticket-details">
            <div className="card-heading">
              <h2>{ticket.title}</h2>
              <StatusBadge status={ticket.status} />
            </div>

            <div className="detail-grid">
              <div>
                <small>Ticket ID</small>
                <p>{ticket._id}</p>
              </div>

              <div>
                <small>Category</small>
                <p>{ticket.category}</p>
              </div>

              <div>
                <small>Priority</small>
                <p>{ticket.priority}</p>
              </div>

              <div>
                <small>Created By</small>
                <p>{ticket.createdBy?.name || "User"}</p>
              </div>

              <div>
                <small>Created At</small>
                <p>{new Date(ticket.createdAt).toLocaleString()}</p>
              </div>

              <div>
                <small>Last Updated</small>
                <p>{new Date(ticket.updatedAt).toLocaleString()}</p>
              </div>
            </div>

            <div className="description-section">
              <h3>Issue Description</h3>
              <p>{ticket.description}</p>
            </div>

            {ticket.resolutionNote && (
              <div className="description-section">
                <h3>Resolution Note</h3>
                <p>{ticket.resolutionNote}</p>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </DashboardLayout>
  );
}

export default TicketDetails;
