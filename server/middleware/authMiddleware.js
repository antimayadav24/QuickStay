import User from "../models/User.js";
import { errorResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";

export const protect = async (req, res, next) => {
  try {
    const userId = req.auth?.userId;
    req.userId = userId || null;

    // ❌ no auth
    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }

    // Optional DB lookup (never block requests if user isn't in DB yet)
    // NOTE: req.auth.userId is the only source of truth for auth.
    try {
      req.dbUser = await User.findById(userId);
    } catch (e) {
      logger.warn("AUTH MIDDLEWARE: failed to load db user:", e?.message);
      req.dbUser = null;
    }

    next();
  } catch (error) {
    logger.error("AUTH MIDDLEWARE ERROR:", error);
    return errorResponse(res, "Internal server error", 500);
  }
};