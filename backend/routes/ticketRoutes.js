
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicketStatus,
} = require("../controllers/ticketController");

// All ticket routes require authentication.
router.use(authMiddleware);

// USER: Create a ticket
router.post(
  "/",
  authorizeRoles("user"),
  createTicket
);

// USER / ADMIN: Get tickets
router.get("/", getTickets);

// USER / ADMIN: Get a particular ticket
router.get("/:id", getTicketById);

// ADMIN: Update ticket status
router.patch(
  "/:id/status",
  authorizeRoles("admin"),
  updateTicketStatus
);

module.exports = router;
