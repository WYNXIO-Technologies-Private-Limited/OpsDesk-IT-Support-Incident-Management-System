import { useCallback, useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, ChevronLeft, ChevronRight, Eye, Ticket as TicketIcon } from "lucide-react";
import { getMyTickets, getTicketById } from "../../services/ticketService";
import "./MyTickets.css";

const FILTERS = ["All", "Open", "In Progress", "Resolved"];
const PAGE_SIZE = 10;

function formatDate(value) {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

function messageFrom(error, fallback) {
  return error.response?.data?.message || fallback;
}

function MyTickets() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get("ticket");
  const filter = FILTERS.includes(searchParams.get("status")) ? searchParams.get("status") : "All";
  const requestedPage = Math.max(1, Number.parseInt(searchParams.get("page"), 10) || 1);
  const [tickets, setTickets] = useState([]);
  const [pagination, setPagination] = useState({ currentPage: requestedPage, totalPages: 0, totalTickets: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [detailRetry, setDetailRetry] = useState(0);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const result = await getMyTickets({ status: filter === "All" ? undefined : filter, page: requestedPage, limit: PAGE_SIZE });
      setTickets(Array.isArray(result.tickets) ? result.tickets : []);
      setPagination(result.pagination || { currentPage: requestedPage, totalPages: 0, totalTickets: 0 });
    } catch (requestError) {
      setTickets([]);
      setError(messageFrom(requestError, "Tickets could not be loaded. Please try again."));
    } finally {
      setLoading(false);
    }
  }, [filter, requestedPage]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadTickets();
  }, [loadTickets]);

  useEffect(() => {
    if (!selectedId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDetail(null);
      setDetailError("");
      return;
    }
    let active = true;
    setDetailLoading(true);
    setDetailError("");
    setDetail(null);
    getTicketById(selectedId)
      .then((result) => { if (active) setDetail(result.ticket); })
      .catch((requestError) => { if (active) setDetailError(messageFrom(requestError, "Ticket details could not be loaded.")); })
      .finally(() => { if (active) setDetailLoading(false); });
    return () => { active = false; };
  }, [selectedId, detailRetry]);

  const updateQuery = (next) => {
    const params = new URLSearchParams(searchParams);
    Object.entries(next).forEach(([key, value]) => value ? params.set(key, value) : params.delete(key));
    setSearchParams(params);
  };
  const closeDetails = () => updateQuery({ ticket: "" });
  const totalPages = pagination.totalPages || 0;

  return (
    <main className="tickets-page">
      <header className="tickets-header">
        <div>
          <Link className="tickets-back" to="/dashboard"><ArrowLeft size={16} /> Dashboard</Link>
          <p className="tickets-eyebrow">SUPPORT CENTER</p>
          <h1>My tickets</h1>
          <p className="tickets-intro">Track your requests and see the latest updates.</p>
        </div>
        <div className="tickets-count"><TicketIcon size={18} /><span><strong>{pagination.totalTickets || 0}</strong> total tickets</span></div>
      </header>

      <section className="tickets-panel" aria-label="Your support tickets">
        <div className="tickets-toolbar">
          <div className="tickets-filters" role="group" aria-label="Filter tickets by status">
            {FILTERS.map((item) => (
              <button key={item} type="button" className={`ticket-filter${filter === item ? " is-active" : ""}`} aria-pressed={filter === item} onClick={() => updateQuery({ status: item === "All" ? "" : item, page: "" })}>{item}</button>
            ))}
          </div>
          {!loading && !error && <span className="tickets-range">{pagination.totalTickets ? `Showing ${(pagination.currentPage - 1) * pagination.limit + 1}–${Math.min(pagination.currentPage * pagination.limit, pagination.totalTickets)} of ${pagination.totalTickets}` : ""}</span>}
        </div>

        {loading ? (
          <div className="tickets-state" role="status"><span className="tickets-spinner" />Loading your tickets…</div>
        ) : error ? (
          <div className="tickets-state tickets-state-error" role="alert"><strong>Unable to load tickets</strong><span>{error}</span><button type="button" className="tickets-retry" onClick={loadTickets}>Try again</button></div>
        ) : tickets.length === 0 ? (
          <div className="tickets-state"><span className="tickets-empty-icon"><TicketIcon size={23} /></span><strong>{filter === "All" ? "No tickets yet" : `No ${filter.toLowerCase()} tickets`}</strong><span>{filter === "All" ? "Your support requests will appear here." : "Try another status filter to see your tickets."}</span></div>
        ) : (
          <>
            <div className="tickets-table-wrap">
              <table className="tickets-table">
                <thead><tr><th scope="col">Ticket</th><th scope="col">Category</th><th scope="col">Priority</th><th scope="col">Status</th><th scope="col">Created</th><th scope="col"><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>{tickets.map((ticket) => (
                  <tr key={ticket._id}>
                    <td data-label="Ticket"><span className="ticket-id">#{ticket._id?.slice(-6).toUpperCase() || "—"}</span><span className="ticket-title">{ticket.title}</span></td>
                    <td data-label="Category">{ticket.category || "—"}</td>
                    <td data-label="Priority"><span className={`ticket-priority priority-${(ticket.priority || "").toLowerCase()}`}>{ticket.priority || "—"}</span></td>
                    <td data-label="Status"><span className={`ticket-status status-${(ticket.status || "").toLowerCase().replaceAll(" ", "-")}`}>{ticket.status || "Unknown"}</span></td>
                    <td data-label="Created">{formatDate(ticket.createdAt)}</td>
                    <td data-label="Action"><button className="ticket-view" type="button" onClick={() => updateQuery({ ticket: ticket._id })}><Eye size={15} /> View details</button></td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
            <nav className="tickets-pagination" aria-label="Ticket pages">
              <span>Page {pagination.currentPage} of {totalPages}</span>
              <div><button type="button" aria-label="Previous page" disabled={pagination.currentPage <= 1} onClick={() => updateQuery({ page: String(pagination.currentPage - 1) })}><ChevronLeft size={17} /> Previous</button><button type="button" aria-label="Next page" disabled={pagination.currentPage >= totalPages} onClick={() => updateQuery({ page: String(pagination.currentPage + 1) })}>Next <ChevronRight size={17} /></button></div>
            </nav>
          </>
        )}
      </section>

      {selectedId && <div className="ticket-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeDetails(); }}>
        <section className="ticket-modal" role="dialog" aria-modal="true" aria-labelledby="ticket-detail-heading">
          <button type="button" className="ticket-modal-close" onClick={closeDetails} aria-label="Close ticket details">×</button>
          {detailLoading ? <div className="tickets-state" role="status"><span className="tickets-spinner" />Loading ticket details…</div> : detailError ? <div className="tickets-state tickets-state-error" role="alert"><strong>Unable to load ticket</strong><span>{detailError}</span><button type="button" className="tickets-retry" onClick={() => setDetailRetry((value) => value + 1)}>Try again</button></div> : detail && <>
            <p className="tickets-eyebrow">TICKET DETAILS</p><h2 id="ticket-detail-heading">{detail.title}</h2>
            <p className="ticket-detail-id">Ticket #{detail._id}</p>
            <div className="ticket-detail-grid"><div><span>Status</span><strong className={`ticket-status status-${(detail.status || "").toLowerCase().replaceAll(" ", "-")}`}>{detail.status}</strong></div><div><span>Priority</span><strong>{detail.priority || "—"}</strong></div><div><span>Category</span><strong>{detail.category || "—"}</strong></div><div><span>Created</span><strong>{formatDate(detail.createdAt)}</strong></div></div>
            <div className="ticket-description"><h3>Description</h3><p>{detail.description || "No description provided."}</p></div>
          </>}
        </section>
      </div>}
    </main>
  );
}

export default MyTickets;
