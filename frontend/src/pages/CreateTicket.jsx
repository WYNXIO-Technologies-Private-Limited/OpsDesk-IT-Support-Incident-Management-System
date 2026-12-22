
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import { createTicket } from "../services/ticketService";

function CreateTicket({ user }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Software",
    priority: "Medium",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (formData.title.trim().length < 5) {
      setError("Title must contain at least 5 characters.");
      return;
    }

    if (formData.description.trim().length < 10) {
      setError("Description must contain at least 10 characters.");
      return;
    }

    try {
      setLoading(true);

      await createTicket({
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
      });

      navigate("/tickets", {
        state: { message: "Ticket created successfully!" },
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to create ticket"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
<DashboardLayout title="Create Support Ticket" user={user}>
      <div className="form-page">
        <div className="content-card">
          <h2>Report a New Issue</h2>
          <p>Provide details about the issue you are experiencing.</p>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Ticket Title</label>
              <input
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter issue title"
                maxLength={120}
                required
              />
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Explain your issue in detail..."
                rows="5"
                maxLength={2000}
                required
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option>Software</option>
                  <option>Hardware</option>
                  <option>Network</option>
                  <option>Access</option>
                  <option>Others</option>
                </select>
              </div>

              <div className="form-group">
                <label>Priority</label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="primary-button"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Ticket"}
            </button>
          </form>
        </div>
      </div>
    </DashboardLayout>
  );
}

export default CreateTicket;
