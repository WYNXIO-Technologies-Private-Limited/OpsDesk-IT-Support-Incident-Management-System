
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const { authorizeRoles } = require("../middleware/authMiddleware");

const {
  createTicket,
  getMyTickets,
  getTicketById,
  updateTicketStatus,
} = require("../controllers/ticketController");

// GET /api/tickets/my
router.get("/my", authMiddleware, getMyTickets);

// POST /api/tickets
router.post("/", authMiddleware, createTicket);

// PATCH /api/tickets/:id/status
// Only admin can update ticket status
router.patch(
  "/:id/status",
  authMiddleware,
  authorizeRoles("admin"),
  updateTicketStatus
);

// GET /api/tickets/:id
router.get("/:id", authMiddleware, getTicketById);

module.exports = router;
