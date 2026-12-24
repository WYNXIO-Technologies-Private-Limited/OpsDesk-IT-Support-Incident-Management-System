
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// MIDDLEWARE
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// HEALTH CHECK
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to OpsDesk API",
    status: "Server is running",
  });
});

// SPRINT 1: AUTHENTICATION
app.use("/api/auth", require("./routes/authRoutes"));

// SPRINT 2: TICKET MANAGEMENT
app.use("/api/tickets", require("./routes/ticketRoutes"));

// SPRINT 2: DASHBOARD
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

// SPRINT 3: ADMIN USER MANAGEMENT
app.use("/api/admin", require("./routes/adminUserRoutes"));

// UNKNOWN API ROUTE
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

// ERROR HANDLER
app.use((err, req, res, next) => {
  console.error("Server error:", err);

  res.status(500).json({
    success: false,
    message: "Internal server error",
  });
});

// START SERVER
const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`OpsDesk server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
