import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import { v2 as cloudinary } from "cloudinary";
import { errorResponse, successResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";
import { validateRoomInput } from "../utils/validators.js";

// ===============================
// CREATE ROOM (SAFE + AUTH FIX)
// ===============================
export const createRoom = async (req, res) => {
  try {
    const { roomType, pricePerNight, pricePerHour, amenities } = req.body;

    const userId = req.auth?.userId;

    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }

    const hotel = await Hotel.findOne({ owner: userId });

    if (!hotel) {
      return errorResponse(res, "Hotel not found for this owner", 404);
    }

    const errors = validateRoomInput({ roomType, pricePerNight, pricePerHour, amenities });
    if (errors.length) return errorResponse(res, errors[0], 400, { errors });

    // FIX: if no files uploaded
    if (!req.files || req.files.length === 0) {
      return errorResponse(res, "No images uploaded", 400);
    }

    const images = await Promise.all(
      req.files.map(async (file) => {
        const result = await cloudinary.uploader.upload(file.path);
        return result.secure_url;
      })
    );

    await Room.create({
      hotel: hotel._id,
      roomType,
      pricePerNight: Number(pricePerNight),
      pricePerHour: Math.max(0, Number(pricePerHour || 0)),
      amenities: JSON.parse(amenities || "[]"),
      images,
    });

    return successResponse(res, {}, "Room created successfully", 201);
  } catch (error) {
    logger.error("CREATE ROOM error:", error);
    return errorResponse(res, error.message, 500);
  }
};

// ===============================
// GET ALL ROOMS (SAFE POPULATE)
// ===============================
export const getRooms = async (req, res) => {
  try {
    const rooms = await Room.find({ isAvailable: true })
      .populate({
        path: "hotel",
        populate: {
          path: "owner",
          select: "image name email",
        },
      })
      .lean()
      .sort({ createdAt: -1 });

    return successResponse(res, { rooms }, "Rooms fetched");
  } catch (error) {
    logger.error("GET ROOMS error:", error);
    return errorResponse(res, error.message, 500);
  }
};

// ===============================
// OWNER ROOMS (NO NULL CRASH)
// ===============================
export const getOwnerRooms = async (req, res) => {
  try {
    const userId = req.auth?.userId;

    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }

    const hotelData = await Hotel.findOne({ owner: userId });

    if (!hotelData) {
      return successResponse(res, { rooms: [] }, "Rooms fetched");
    }

    const rooms = await Room.find({
      hotel: hotelData._id,
    }).populate({
      path: "hotel",
      populate: {
        path: "owner",
        select: "image name",
      },
    });

    return successResponse(res, { rooms }, "Rooms fetched");
  } catch (error) {
    logger.error("GET OWNER ROOMS error:", error);
    return errorResponse(res, error.message, 500);
  }
};

// ===============================
// TOGGLE ROOM AVAILABILITY
// ===============================
export const toggleRoomAvailability = async (req, res) => {
  try {
    const { roomId } = req.body;

    if (!roomId) {
      return errorResponse(res, "roomId is required", 400);
    }

    const room = await Room.findById(roomId);

    if (!room) {
      return errorResponse(res, "Room not found", 404);
    }

    room.isAvailable = !room.isAvailable;
    await room.save();

    return successResponse(res, { isAvailable: room.isAvailable }, "Room availability updated");
  } catch (error) {
    logger.error("TOGGLE AVAILABILITY error:", error);
    return errorResponse(res, error.message, 500);
  }
};