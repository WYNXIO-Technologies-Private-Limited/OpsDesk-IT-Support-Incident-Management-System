const mongoose = require("mongoose");
const User = require("../models/User");

const USER_FIELDS = "name email role createdAt";
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 50;

function parsePositiveInteger(value, fallback, maximum = Number.MAX_SAFE_INTEGER) {
  if (value === undefined) return { value: fallback };
  if (!/^[1-9]\d*$/.test(String(value))) return { error: true };

  const parsed = Number(value);
  if (!Number.isSafeInteger(parsed) || parsed > maximum) return { error: true };
  return { value: parsed };
}

const getUsers = async (req, res) => {
  try {
    const { search, role } = req.query;
    const parsedPage = parsePositiveInteger(req.query.page, DEFAULT_PAGE);
    const parsedLimit = parsePositiveInteger(req.query.limit, DEFAULT_LIMIT, MAX_LIMIT);

    if (parsedPage.error || parsedLimit.error) {
      return res.status(400).json({
        success: false,
        message: `Page must be a positive integer and limit must be between 1 and ${MAX_LIMIT}`,
      });
    }

    if (role !== undefined && !["user", "admin"].includes(role)) {
      return res.status(400).json({
        success: false,
        message: "Role must be either user or admin",
      });
    }

    if (search !== undefined && typeof search !== "string") {
      return res.status(400).json({ success: false, message: "Search must be a string" });
    }

    const filter = {};
    if (role) filter.role = role;

    const cleanSearch = search?.trim();
    if (cleanSearch) {
      const escapedSearch = cleanSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: escapedSearch, $options: "i" } },
        { email: { $regex: escapedSearch, $options: "i" } },
      ];
    }

    const page = parsedPage.value;
    const limit = parsedLimit.value;
    const skip = (page - 1) * limit;
    if (!Number.isSafeInteger(skip)) {
      return res.status(400).json({
        success: false,
        message: "Page is outside the supported range",
      });
    }

    const [users, total] = await Promise.all([
      User.find(filter)
        .select(USER_FIELDS)
        .sort({ createdAt: -1, _id: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      User.countDocuments(filter),
    ]);

    return res.status(200).json({
      success: true,
      users,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Get users error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch users" });
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ success: false, message: "Invalid user ID" });
    }

    const user = await User.findById(id).select(USER_FIELDS).lean();
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    return res.status(200).json({ success: true, user });
  } catch (error) {
    console.error("Get user error:", error);
    return res.status(500).json({ success: false, message: "Unable to fetch user" });
  }
};

module.exports = { getUsers, getUserById };
