import Stripe from "stripe";
import Subscription from "../models/Subscription.js";
import Hotel from "../models/Hotel.js";
import { errorResponse, successResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createSubscriptionCheckout = async (req, res) => {
  try {
    const userId = req.auth?.userId;

    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }

    // 🔥 FIX: hotelId optional kar diya
    const hotelId = req.body?.hotelId || null;

    const priceId = process.env.STRIPE_MONTHLY_PRICE_ID;

    if (!priceId) {
      return errorResponse(res, "Price ID missing in .env", 500);
    }

    const origin = req.headers.origin;

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${origin}/my-subscriptions`,
      cancel_url: `${origin}/`,
      metadata: {
        userId,
        hotelId: hotelId || "none",
      },
    });

    return successResponse(res, { url: session.url }, "Stripe session created");

  } catch (error) {
    console.log("STRIPE ERROR:", error); // 🔥 must
    return errorResponse(res, error.message, 500);
  }
};

export const getMySubscriptions = async (req, res) => {
  try {
    const userId = req.auth?.userId;

    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }

    const subs = await Subscription.find({ userId }).sort({ createdAt: -1 });

    return successResponse(res, { subscriptions: subs }, "Subscriptions fetched");

  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};