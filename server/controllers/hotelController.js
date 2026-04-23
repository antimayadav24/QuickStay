import Hotel from "../models/Hotel.js";
import User from "../models/User.js";
import { errorResponse, successResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";
import { validateHotelInput } from "../utils/validators.js";

// API to create a new hotel
// POST /api/hotels
export const registerHotel = async (req, res) => {
  try {
    const { name, address, contact, city, state } = req.body;
    const owner = req.auth?.userId;

    if (!owner) return errorResponse(res, "Not authenticated", 401);

    const errors = validateHotelInput({ name, address, contact, city, state });
    if (errors.length) return errorResponse(res, errors[0], 400, { errors });

    const newHotel = await Hotel.create({ name, address, contact, city, state, owner });

    // Update user role to hotelOwner
    await User.findByIdAndUpdate(owner, { role: 'hotelOwner' });

    return successResponse(res, newHotel, "Hotel registered successfully", 201);
  } catch (error) {
    logger.error("REGISTER HOTEL error:", error);
    return errorResponse(res, error.message, 500);
  }
};

// API to get owner's hotel
export const getOwnerHotel = async (req, res) => {
  try {
    const owner = req.auth?.userId;
    const hotel = await Hotel.findOne({ owner });
    if (!hotel) return errorResponse(res, "Hotel not found", 404);
    return successResponse(res, hotel, "Hotel fetched successfully");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// API to update hotel
export const updateHotel = async (req, res) => {
  try {
    const owner = req.auth?.userId;
    const { name, address, contact, city, state } = req.body;
    const hotel = await Hotel.findOneAndUpdate({ owner }, { name, address, contact, city, state }, { new: true });
    if (!hotel) return errorResponse(res, "Hotel not found", 404);
    return successResponse(res, hotel, "Hotel updated successfully");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};

// API to delete hotel
export const deleteHotel = async (req, res) => {
  try {
    const owner = req.auth?.userId;
    const hotel = await Hotel.findOneAndDelete({ owner });
    if (!hotel) return errorResponse(res, "Hotel not found", 404);
    
    // Optional: Reset user role if no other hotels
    const otherHotels = await Hotel.countDocuments({ owner });
    if (otherHotels === 0) {
        await User.findByIdAndUpdate(owner, { role: 'user' });
    }

    return successResponse(res, {}, "Hotel deleted successfully");
  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};