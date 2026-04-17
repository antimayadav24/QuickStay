
import User from "../models/User.js";
import { errorResponse, successResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";

// Get User data using Token (JWT)
// GET /api/user/
export const getUserData = async (req, res) => {
  try {
    const userId = req.auth?.userId;
    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }

    const user = await User.findById(userId);
    return successResponse(
      res,
      { role: user?.role || "user", recentSearchedCities: user?.recentSearchedCities || [] },
      "User fetched"
    );
  } catch (error) {
    logger.error("GET /api/user error:", error);
    return errorResponse(res, error.message, 500);
  }
};

// Store User Recent Searched Cities
// POST /api/user/recent-searched-cities
export const storeRecentSearchedCities = async (req, res) => {
  try {
    const { recentSearchedCity } = req.body;
    const userId = req.auth?.userId;
    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }
    if (!recentSearchedCity || typeof recentSearchedCity !== "string") {
      return errorResponse(res, "recentSearchedCity is required", 400);
    }

    const user = await User.findById(userId);
    if (!user) {
      return errorResponse(res, "User not found", 404);
    }
    // Store max 3 recent searched cities
    if (user.recentSearchedCities.length < 3) {
      user.recentSearchedCities.push(recentSearchedCity);
    } else {
      user.recentSearchedCities.shift();
      user.recentSearchedCities.push(recentSearchedCity);
    }
    await user.save();
    return successResponse(res, {}, "City added");
  } catch (error) {
    logger.error("POST /api/user/store-recent-search error:", error);
    return errorResponse(res, error.message, 500);
  }
};