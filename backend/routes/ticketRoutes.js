
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  createTicket,
} = require("../controllers/ticketController");

// POST /api/tickets
// Authentication required.
router.post("/", authMiddleware, createTicket);

module.exports = router;
