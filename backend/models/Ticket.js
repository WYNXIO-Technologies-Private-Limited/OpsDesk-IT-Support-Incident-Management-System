
const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Ticket title is required"],
      trim: true,
      minlength: [3, "Ticket title must be at least 3 characters"],
      maxlength: [120, "Ticket title cannot exceed 120 characters"],
    },

    description: {
      type: String,
      required: [true, "Ticket description is required"],
      trim: true,
      minlength: [10, "Ticket description must be at least 10 characters"],
      maxlength: [2000, "Ticket description cannot exceed 2000 characters"],
    },

    category: {
      type: String,
      required: [true, "Ticket category is required"],
      enum: {
        values: ["Software", "Hardware", "Network", "Access", "Others"],
        message: "Invalid ticket category",
      },
    },

    priority: {
      type: String,
      required: [true, "Ticket priority is required"],
      enum: {
        values: ["Low", "Medium", "High"],
        message: "Invalid ticket priority",
      },
    },

    status: {
      type: String,
      enum: {
        values: ["Open", "In Progress", "Resolved"],
        message: "Invalid ticket status",
      },
      default: "Open",
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Ticket creator is required"],
    },
  },
  {
    timestamps: true,
  }
);

const Ticket = mongoose.model("Ticket", ticketSchema);

module.exports = Ticket;
