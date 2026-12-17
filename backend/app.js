
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

// MIDDLEWARE

app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN,
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// HEALTH CHECK API

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to OpsDesk API",
    status: "Server is running",
  });
});

// AUTHENTICATION ROUTES

app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/tickets", require("./routes/ticketRoutes"));

app.use("/api/dashboard", require("./routes/dashboardRoutes"));

// SERVER STARTUP

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(
        `OpsDesk server running on port ${PORT}`
      );
    });

  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );

    process.exit(1);
  }
};

startServer();
