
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

// EXISTING ADMIN DASHBOARD STATISTICS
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
      Ticket.countDocuments({ status: "In Progress" }),
      Ticket.countDocuments({ status: "Resolved" }),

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
        { $sort: { count: -1 } },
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

// HELPER: VALIDATE DATE FORMAT
const parseDate = (value) => {
  if (typeof value !== "string" ||
      !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const date = new Date(`${value}T00:00:00.000Z`);

  if (Number.isNaN(date.getTime()) ||
      date.toISOString().slice(0, 10) !== value) {
    return null;
  }

  return date;
};

// SPRINT 3: ADMIN DASHBOARD ANALYTICS API
const getAdminDashboardSummary = async (req, res) => {
  try {
    const { from, to } = req.query;

    // Validate date parameters
    let fromDate = null;
    let toDate = null;

    if (from !== undefined) {
      fromDate = parseDate(from);

      if (!fromDate) {
        return res.status(400).json({
          success: false,
          message: "Invalid 'from' date. Use YYYY-MM-DD format.",
        });
      }
    }

    if (to !== undefined) {
      toDate = parseDate(to);

      if (!toDate) {
        return res.status(400).json({
          success: false,
          message: "Invalid 'to' date. Use YYYY-MM-DD format.",
        });
      }
    }

    if (fromDate && toDate && fromDate > toDate) {
      return res.status(400).json({
        success: false,
        message: "'from' date cannot be later than 'to' date.",
      });
    }

    // Build date filter
    const matchFilter = {};

    if (fromDate || toDate) {
      matchFilter.createdAt = {};

      if (fromDate) {
        matchFilter.createdAt.$gte = fromDate;
      }

      if (toDate) {
        const nextDay = new Date(toDate);
        nextDay.setUTCDate(nextDay.getUTCDate() + 1);

        // Include the complete 'to' date
        matchFilter.createdAt.$lt = nextDay;
      }
    }

    // Ticket statistics
    const [
      totalTickets,
      open,
      inProgress,
      resolved,
      categoryStats,
      ticketTrend,
      recentTickets,
    ] = await Promise.all([
      Ticket.countDocuments(matchFilter),

      Ticket.countDocuments({
        ...matchFilter,
        status: "Open",
      }),

      Ticket.countDocuments({
        ...matchFilter,
        status: "In Progress",
      }),

      Ticket.countDocuments({
        ...matchFilter,
        status: "Resolved",
      }),

      // Category breakdown
      Ticket.aggregate([
        { $match: matchFilter },
        {
          $group: {
            _id: "$category",
            count: { $sum: 1 },
          },
        },
      ]),

      // Daily ticket trend
      Ticket.aggregate([
        { $match: matchFilter },
        {
          $group: {
            _id: {
              $dateToString: {
                format: "%Y-%m-%d",
                date: "$createdAt",
                timezone: "UTC",
              },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { _id: 1 } },
      ]),

      // Latest 10 tickets with limited requester details
      Ticket.find(matchFilter)
        .select("title category priority status createdAt createdBy")
        .populate("createdBy", "name email")
        .sort({ createdAt: -1 })
        .limit(10)
        .lean(),
    ]);

    // Include all categories, even when count is zero
    const categories = [
      "Software",
      "Hardware",
      "Network",
      "Access",
      "Others",
    ];

    const categoryBreakdown = categories.map((category) => {
      const found = categoryStats.find(
        (item) => item._id === category
      );

      return {
        category,
        count: found ? found.count : 0,
      };
    });

    // Prepare recent ticket response
    const formattedRecentTickets = recentTickets.map((ticket) => ({
      ticketId: ticket._id,
      title: ticket.title,
      requester: ticket.createdBy
        ? {
            name: ticket.createdBy.name,
            email: ticket.createdBy.email,
          }
        : null,
      category: ticket.category,
      priority: ticket.priority,
      status: ticket.status,
      createdAt: ticket.createdAt,
    }));

    return res.status(200).json({
      success: true,
      totalTickets,
      open,
      inProgress,
      resolved,
      categoryBreakdown,
      ticketTrend: ticketTrend.map((item) => ({
        date: item._id,
        count: item.count,
      })),
      recentTickets: formattedRecentTickets,
    });
  } catch (error) {
    console.error("Admin dashboard summary error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard summary",
    });
  }
};

module.exports = {
  getUserDashboard,
  getAdminDashboard,
  getAdminDashboardSummary,
};
