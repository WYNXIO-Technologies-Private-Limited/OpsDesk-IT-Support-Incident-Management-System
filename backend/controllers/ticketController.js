
const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");

// 1. CREATE TICKET
const createTicket = async (req, res) => {
  try {
    const body =
      req.body &&
      typeof req.body === "object" &&
      !Array.isArray(req.body)
        ? req.body
        : {};

    const allowedFields = [
      "title",
      "description",
      "category",
      "priority",
    ];

    const unexpectedFields = Object.keys(body).filter(
      (field) => !allowedFields.includes(field)
    );

    if (unexpectedFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Unexpected fields in request",
      });
    }

    const { title, description, category, priority } = body;

    if (
      typeof title !== "string" ||
      typeof description !== "string" ||
      typeof category !== "string" ||
      typeof priority !== "string" ||
      !title.trim() ||
      !description.trim() ||
      !category.trim() ||
      !priority.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All ticket fields are required",
      });
    }

    const ticket = await Ticket.create({
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      priority: priority.trim(),
      createdBy: req.user.id,
    });

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      ticket,
    });

  } catch (error) {
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({
        success: false,
        message: "Ticket validation failed",
        errors: Object.values(error.errors).map(
          (item) => item.message
        ),
      });
    }

    console.error("Create ticket error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create ticket",
    });
  }
};


// 2. GET MY TICKETS WITH FILTERING AND PAGINATION
const getMyTickets = async (req, res) => {
  try {
    const { status } = req.query;

    const allowedStatuses = [
      "Open",
      "In Progress",
      "Resolved",
    ];

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket status",
      });
    }

    const page = Math.max(
      1,
      parseInt(req.query.page, 10) || 1
    );

    const limit = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 10)
    );

    const filter = {
      createdBy: req.user.id,
    };

    if (status) {
      filter.status = status;
    }

    const [tickets, totalTickets] = await Promise.all([
      Ticket.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .select("-__v"),

      Ticket.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      tickets,
      pagination: {
        currentPage: page,
        limit,
        totalTickets,
        totalPages: Math.ceil(totalTickets / limit),
      },
    });

  } catch (error) {
    console.error("Get my tickets error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve tickets",
    });
  }
};


// 3. GET SINGLE TICKET WITH OWNERSHIP VALIDATION
const getTicketById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    const ticket = await Ticket.findById(id).select("-__v");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    const isOwner =
      ticket.createdBy.toString() === req.user.id;

    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to access this ticket",
      });
    }

    return res.status(200).json({
      success: true,
      ticket,
    });

  } catch (error) {
    console.error("Get ticket error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve ticket",
    });
  }
};


// 4. ADMIN ONLY - UPDATE TICKET STATUS
const updateTicketStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body || {};

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket ID",
      });
    }

    const allowedStatuses = [
      "Open",
      "In Progress",
      "Resolved",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket status",
      });
    }

    const ticket = await Ticket.findByIdAndUpdate(
      id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    ).select("-__v");

    if (!ticket) {
      return res.status(404).json({
        success: false,
        message: "Ticket not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Ticket status updated successfully",
      ticket,
    });

  } catch (error) {
    console.error("Update ticket status error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update ticket status",
    });
  }
};


// 5. USER DASHBOARD SUMMARY
const getUserSummary = async (req, res) => {
  try {
    const userId = new mongoose.Types.ObjectId(req.user.id);

    const [total, open, inProgress, resolved, recentTickets] =
      await Promise.all([
        Ticket.countDocuments({ createdBy: userId }),

        Ticket.countDocuments({
          createdBy: userId,
          status: "Open",
        }),

        Ticket.countDocuments({
          createdBy: userId,
          status: "In Progress",
        }),

        Ticket.countDocuments({
          createdBy: userId,
          status: "Resolved",
        }),

        Ticket.find({ createdBy: userId })
          .sort({ createdAt: -1 })
          .limit(5)
          .select("-__v"),
      ]);

    return res.status(200).json({
      success: true,
      summary: {
        total,
        open,
        inProgress,
        resolved,
      },
      recentTickets,
    });

  } catch (error) {
    console.error("User summary error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve dashboard summary",
    });
  }
};


module.exports = {
  createTicket,
  getMyTickets,
  getTicketById,
  updateTicketStatus,
  getUserSummary,
};
