
const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  getUsers,
  getUserById,
} = require("../controllers/adminUserController");

const {
  getAdminDashboardSummary,
} = require("../controllers/dashboardController");

const router = express.Router();

// Authentication and admin authorization
router.use(authMiddleware);
router.use(authorizeRoles("admin"));

// Sprint 3: Admin Dashboard Analytics
router.get("/dashboard-summary", getAdminDashboardSummary);

// Admin User Management
router.get("/users", getUsers);
router.get("/users/:id", getUserById);

module.exports = router;
