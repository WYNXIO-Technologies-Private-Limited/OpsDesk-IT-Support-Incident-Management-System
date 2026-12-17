
const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");

const createTicket = async (req, res) => {
  try {
    // Accept only a JSON object as the request body.
    const body =
      req.body &&
      typeof req.body === "object" &&
      !Array.isArray(req.body)
        ? req.body
        : {};

    // Only these fields are accepted from the client.
    const allowedFields = ["title", "description", "category", "priority"];

    // Reject unexpected or server-managed fields.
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

    // Validate field types.
    if (
      typeof title !== "string" ||
      typeof description !== "string" ||
      typeof category !== "string" ||
      typeof priority !== "string"
    ) {
      return res.status(400).json({
        success: false,
        message: "All ticket fields are required and must be strings",
      });
    }

    // Validate empty or whitespace-only values.
    if (
      !title.trim() ||
      !description.trim() ||
      !category.trim() ||
      !priority.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Ticket fields cannot be empty",
      });
    }

    // Create ticket using authenticated user's ID.
    // Never accept createdBy from the client.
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
    // Handle Mongoose validation errors.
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

module.exports = {
  createTicket,
};
