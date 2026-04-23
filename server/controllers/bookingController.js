import transporter from "../configs/nodemailer.js";
import Booking from "../models/Booking.js";
import Hotel from "../models/Hotel.js";
import Room from "../models/Room.js";
import Stripe from "stripe";
import User from "../models/User.js";
import Subscription from "../models/Subscription.js";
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

    const { computedCheckOutDate, totalPrice: originalTotalPrice } = computeBookingWindowAndPrice({
      bookingType,
      checkInDate,
      checkOutDate,
      hours,
      roomData,
    });

    // Check for Global Subscription
    let finalPrice = originalTotalPrice;
    try {
        const activeSub = await Subscription.findOne({
            userId,
            planType: "global_monthly",
            status: "active",
            endDate: { $gte: new Date() }
        });
        if (activeSub) {
            finalPrice = 0;
            logger.info(`Applying Global Subscription for user ${userId}. Price set to 0.`);
        }
    } catch (e) {
        logger.warn("Subscription check failed:", e.message);
    }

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
      totalPrice: finalPrice,
      bookingType,
      hours: bookingType === "hourly" ? Number(hours) : 0,
    });

    // professional email notification
    try {
      const dbUser = await User.findById(userId);
      const toEmail = dbUser?.email;
      if (!toEmail) throw new Error("User email not found");

      const emailHtml = `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px; border: 1px solid #f0f0f0; border-radius: 20px;">
          <div style="text-align: center; margin-bottom: 40px;">
              <h1 style="color: #4f46e5; margin: 0; font-size: 28px; letter-spacing: -1px;">QuickStay</h1>
              <p style="color: #9ca3af; text-transform: uppercase; font-size: 10px; font-weight: 900; letter-spacing: 2px; margin-top: 5px;">Booking Confirmation</p>
          </div>
          <div style="background-color: #f9fafb; padding: 30px; border-radius: 15px; margin-bottom: 30px;">
              <h2 style="color: #111827; margin-top: 0;">Reservation Confirmed! 🎉</h2>
              <p style="color: #4b5563; line-height: 1.6; font-size: 15px;">Hi ${dbUser.name || 'Traveler'}, your stay at <strong>${roomData.hotel.name}</strong> is officially booked. Here are your details:</p>
              
              <div style="margin: 25px 0; padding: 20px; bg: #ffffff; border: 1px solid #e5e7eb; border-radius: 12px;">
                  <table style="width: 100%; border-collapse: collapse;">
                      <tr><td style="padding: 5px 0; color: #6b7280; font-size: 12px; text-transform: uppercase;">Check-In</td><td style="padding: 5px 0; font-weight: bold; text-align: right;">${new Date(checkInDate).toDateString()}</td></tr>
                      <tr><td style="padding: 5px 0; color: #6b7280; font-size: 12px; text-transform: uppercase;">Guests</td><td style="padding: 5px 0; font-weight: bold; text-align: right;">${guests}</td></tr>
                      <tr><td style="padding: 5px 0; color: #6b7280; font-size: 12px; text-transform: uppercase;">Total Paid</td><td style="padding: 5px 0; font-weight: bold; text-align: right; color: #4f46e5; font-size: 18px;">₹${finalPrice}</td></tr>
                  </table>
              </div>

              <p style="color: #6b7280; font-size: 13px;">Please have your ID ready at check-in. We look forward to seeing you!</p>
          </div>
          <div style="text-align: center; color: #9ca3af; font-size: 12px;">
              <p>© 2026 QuickStay. All rights reserved.</p>
          </div>
      </div>
      `;

      await transporter.sendMail({
        from: `"QuickStay Bookings" <${process.env.SENDER_EMAIL || 'bookings@quickstay.com'}>`,
        to: toEmail,
        subject: `Reservation Confirmed: ${roomData.hotel.name}`,
        html: emailHtml,
      });
    } catch (e) {
      logger.warn("Booking confirmation email error:", e.message);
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
            currency: "inr",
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