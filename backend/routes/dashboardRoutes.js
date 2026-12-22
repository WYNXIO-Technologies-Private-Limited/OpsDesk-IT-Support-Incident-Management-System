
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  getUserDashboard,
  getAdminDashboard,
} = require("../controllers/dashboardController");

router.use(authMiddleware);

// User dashboard
router.get(
  "/user",
  authorizeRoles("user"),
  getUserDashboard
);

// Admin dashboard
router.get(
  "/admin",
  authorizeRoles("admin"),
  getAdminDashboard
);

module.exports = router;
