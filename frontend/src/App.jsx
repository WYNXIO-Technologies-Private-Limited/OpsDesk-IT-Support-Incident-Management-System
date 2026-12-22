
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from "react-router-dom";

import Signup from "./components/signup/signup";
import Login from "./components/login/login";
import ProtectedRoute from "./components/ProtectedRoute";
import MyTickets from "./components/tickets/MyTickets";

function Dashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Welcome to OpsDesk User Dashboard 👋</h1>

      <p>Manage and track your support tickets.</p>

      <div>
        <h3>My Tickets</h3>
        <h3>Open: 0</h3>
        <h3>In Progress: 0</h3>
        <h3>Resolved: 0</h3>
      </div>

      <Link to="/tickets">View My Tickets</Link>
      <button>Create New Ticket</button>
    </div>
  );
}

function AdminDashboard() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Welcome to OpsDesk Admin Dashboard 👋</h1>

      <p>Manage support tickets and monitor users.</p>

      <div>
        <h3>Total Tickets: 0</h3>
        <h3>Open Tickets: 0</h3>
        <h3>In Progress: 0</h3>
        <h3>Resolved: 0</h3>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        <Route path="/signup" element={<Signup />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/tickets"
          element={
            <ProtectedRoute allowedRoles={["user"]}>
              <MyTickets />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
