
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getUserSummary,
} = require("../controllers/ticketController");

// GET /api/dashboard/user-summary
router.get(
  "/user-summary",
  authMiddleware,
  getUserSummary
);

module.exports = router;
