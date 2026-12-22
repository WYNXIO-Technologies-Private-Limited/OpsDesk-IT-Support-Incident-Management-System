
const Ticket = require("../models/Ticket");

// USER DASHBOARD STATISTICS
const getUserDashboard = async (req, res) => {
  try {
    const userId = req.user.id;

    const [total, open, inProgress, resolved] =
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
      ]);

    const recentTickets = await Ticket.find({
      createdBy: userId,
    })
      .sort({ createdAt: -1 })
      .limit(5);

    return res.status(200).json({
      success: true,
      statistics: {
        total,
        open,
        inProgress,
        resolved,
      },
      recentTickets,
    });
  } catch (error) {
    console.error("User dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load dashboard",
    });
  }
};

// ADMIN DASHBOARD STATISTICS
const getAdminDashboard = async (req, res) => {
  try {
    const [
      total,
      open,
      inProgress,
      resolved,
      recentTickets,
      categoryStats,
    ] = await Promise.all([
      Ticket.countDocuments(),

      Ticket.countDocuments({ status: "Open" }),

      Ticket.countDocuments({
        status: "In Progress",
      }),

      Ticket.countDocuments({
        status: "Resolved",
      }),

      Ticket.find()
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 })
        .limit(10),

      Ticket.aggregate([
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
          },
        },
        {
          $sort: { count: -1 },
        },
      ]),
    ]);

    return res.status(200).json({
      success: true,
      statistics: {
        total,
        open,
        inProgress,
        resolved,
      },
      recentTickets,
      categoryStats,
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard",
    });
  }
};

module.exports = {
  getUserDashboard,
  getAdminDashboard,
};
