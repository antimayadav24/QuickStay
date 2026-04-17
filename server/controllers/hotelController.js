import Hotel from "../models/Hotel.js";
import User from "../models/User.js";
import { errorResponse, successResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";
import { validateHotelInput } from "../utils/validators.js";

// API to create a new hotel
// POST /api/hotels
export const registerHotel = async (req, res) => {
  try {

    const { name, address, contact, city } = req.body;

    // ✅ Clerk user id use karo
    const owner = req.auth?.userId;

    if (!owner) {
      return errorResponse(res, "Not authenticated", 401);
    }

    const errors = validateHotelInput({ name, address, contact, city });
    if (errors.length) return errorResponse(res, errors[0], 400, { errors });

    // Check if User Already Registered
    const hotel = await Hotel.findOne({ owner });
    if (hotel) {
      return errorResponse(res, "Hotel already registered", 409);
    }

    await Hotel.create({ name, address, contact, city, owner });

    return successResponse(res, {}, "Hotel registered successfully", 201);

  } catch (error) {
    logger.error("REGISTER HOTEL error:", error);
    return errorResponse(res, error.message, 500);
  }
};