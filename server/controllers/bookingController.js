import transporter from "../configs/nodemailer.js";
import Booking from "../models/Booking.js";
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import Stripe from "stripe";
import User from "../models/User.js";
import { errorResponse, successResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";
import { validateBookingInput } from "../utils/validators.js";
import { computeBookingWindowAndPrice, isRoomAvailable } from "../services/bookingService.js";

const getStripe = () => {
  if (!process.env.STRIPE_SECRET_KEY) return null;
  return new Stripe(process.env.STRIPE_SECRET_KEY);
};

// ===============================
// CHECK AVAILABILITY API
// ===============================
export const checkAvailabilityAPI = async (req, res) => {
  try {
    const { room, checkInDate, checkOutDate, bookingType, hours } = req.body;
    if (!room) return errorResponse(res, "room is required", 400);
    if (!checkInDate) return errorResponse(res, "checkInDate is required", 400);

    let computedCheckOut = checkOutDate;
    if ((bookingType || "daily") === "hourly") {
      const h = Number(hours);
      if (!h || h <= 0) return errorResponse(res, "hours must be > 0 for hourly booking", 400);
      const start = new Date(checkInDate);
      if (Number.isNaN(start.getTime())) return errorResponse(res, "Invalid checkInDate", 400);
      computedCheckOut = new Date(start.getTime() + h * 60 * 60 * 1000);
    } else {
      if (!checkOutDate) return errorResponse(res, "checkOutDate is required for daily booking", 400);
    }

    const isAvailable = await isRoomAvailable({ room, checkInDate, checkOutDate: computedCheckOut });

    return successResponse(res, { isAvailable }, "Availability checked");
  } catch (error) {
    logger.error("CHECK AVAILABILITY error:", error);
    return errorResponse(res, error.message, 500);
  }
};

// ===============================
// CREATE BOOKING (FIXED)
// ===============================
export const createBooking = async (req, res) => {
  try {
    const { room, checkInDate, checkOutDate, guests, bookingType = "daily", hours } = req.body;
    const userId = req.auth?.userId;
    if (!userId) return errorResponse(res, "Not authenticated", 401);

    const errors = validateBookingInput({ room, checkInDate, checkOutDate, guests, bookingType, hours });
    if (errors.length) return errorResponse(res, errors[0], 400, { errors });

    const roomData = await Room.findById(room).populate("hotel");

    if (!roomData) {
      return errorResponse(res, "Room not found", 404);
    }

    if (bookingType === "hourly" && (!roomData.pricePerHour || roomData.pricePerHour <= 0)) {
      return errorResponse(res, "This room does not support hourly booking", 400);
    }

    const { computedCheckOutDate, totalPrice } = computeBookingWindowAndPrice({
      bookingType,
      checkInDate,
      checkOutDate,
      hours,
      roomData,
    });

    const available = await isRoomAvailable({ room, checkInDate, checkOutDate: computedCheckOutDate });

    if (!available) {
      return errorResponse(res, "Room is not available", 409);
    }

    const booking = await Booking.create({
      user: userId,
      room,
      hotel: roomData.hotel._id,
      guests: Number(guests),
      checkInDate,
      checkOutDate: computedCheckOutDate,
      totalPrice,
      bookingType,
      hours: bookingType === "hourly" ? Number(hours) : 0,
    });

    // optional email (safe)
    try {
      const dbUser = await User.findById(userId);
      const toEmail = dbUser?.email;
      if (!toEmail) throw new Error("User email not found");
      await transporter.sendMail({
        from: process.env.SENDER_EMAIL,
        to: toEmail,
        subject: "Booking Confirmed",
        html: `<h2>Booking Successful</h2>
               <p>Hotel: ${roomData.hotel.name}</p>
               <p>Total: ${totalPrice}</p>`,
      });
    } catch (e) {
      logger.warn("Email error:", e.message);
    }

    return successResponse(res, { booking }, "Booking created successfully", 201);
  } catch (error) {
    logger.error("CREATE BOOKING error:", error);
    return errorResponse(res, error.message || "Failed to create booking", 500);
  }
};

// ===============================
// GET USER BOOKINGS (FIXED)
// ===============================
export const getUserBookings = async (req, res) => {
  try {
    const userId = req.auth?.userId;
    if (!userId) return errorResponse(res, "Not authenticated", 401);

    const bookings = await Booking.find({ user: userId })
      .populate("room hotel")
      .lean()
      .sort({ createdAt: -1 });

    return successResponse(res, { bookings }, "Bookings fetched");
  } catch (error) {
    logger.error("GET USER BOOKINGS error:", error);
    return errorResponse(res, error.message, 500);
  }
};

// ===============================
// HOTEL BOOKINGS
// ===============================
export const getHotelBookings = async (req, res) => {
  try {
    const ownerId = req.auth?.userId;
    if (!ownerId) return errorResponse(res, "Not authenticated", 401);
    const hotel = await Hotel.findOne({ owner: ownerId });

    if (!hotel) {
      return errorResponse(res, "No hotel found", 404);
    }

    const bookings = await Booking.find({ hotel: hotel._id })
      .populate("room hotel user")
      .lean()
      .sort({ createdAt: -1 });

    const totalBookings = bookings.length;

    const totalRevenue = bookings.reduce(
      (acc, b) => acc + b.totalPrice,
      0
    );

    return successResponse(res, { dashboardData: { totalBookings, totalRevenue, bookings } }, "Dashboard fetched");
  } catch (error) {
    logger.error("GET HOTEL BOOKINGS error:", error);
    return errorResponse(res, error.message, 500);
  }
};

// ===============================
// STRIPE PAYMENT
// ===============================
export const stripePayment = async (req, res) => {
  try {
    const { bookingId } = req.body;
    if (!bookingId) return errorResponse(res, "bookingId is required", 400);

    const stripe = getStripe();
    if (!stripe) {
      logger.error("STRIPE: missing STRIPE_SECRET_KEY");
      return errorResponse(res, "Stripe is not configured", 500);
    }

    const booking = await Booking.findById(bookingId).populate({
      path: "room",
      populate: { path: "hotel" },
    });

    if (!booking) {
      return errorResponse(res, "Booking not found", 404);
    }

    const origin = req.headers.origin;
    if (!origin) return errorResponse(res, "Missing Origin header", 400);

    logger.info("STRIPE: creating checkout session", { bookingId, totalPrice: booking.totalPrice });
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: booking.room.hotel.name,
            },
            unit_amount: booking.totalPrice * 100,
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/my-bookings`,
      cancel_url: `${origin}/my-bookings`,
      metadata: {
        bookingId,
      },
    });

    logger.info("STRIPE: checkout session created", { id: session.id });
    return successResponse(res, { url: session.url }, "Stripe session created");
  } catch (error) {
    logger.error("STRIPE PAYMENT error:", error);
    return errorResponse(res, error.message || "Payment failed", 500);
  }
};