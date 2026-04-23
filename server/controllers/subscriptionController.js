import Stripe from "stripe";
import Subscription from "../models/Subscription.js";
import Hotel from "../models/Hotel.js";
import { errorResponse, successResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";
import dotenv from "dotenv";

dotenv.config();

/* ========================
   STRIPE INIT (ONLY ONCE)
======================== */
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

/* ========================
   CREATE CHECKOUT SESSION
======================== */
export const createSubscriptionCheckout = async (req, res) => {
  try {
    const userId = req.auth?.userId;

    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }

    const hotelId = req.body?.hotelId || "global";
    const planType = req.body?.planType || (hotelId === "global" ? "global_monthly" : "monthly");

    const priceId = process.env.STRIPE_MONTHLY_PRICE_ID;

    if (!priceId) {
      return errorResponse(res, "Stripe Price ID missing in .env", 500);
    }

    const origin = req.headers.origin || "http://localhost:5173";

    const session = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      success_url: `${origin}/my-subscriptions?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/`,
      metadata: {
        userId,
        hotelId,
        planType
      },
    });

    return successResponse(
      res,
      { url: session.url },
      "Stripe session created"
    );

  } catch (error) {
    console.log("STRIPE ERROR:", error);
    return errorResponse(res, error.message, 500);
  }
};

/* ========================
   GET USER SUBSCRIPTIONS
======================== */
export const getMySubscriptions = async (req, res) => {
  try {
    const userId = req.auth?.userId;

    if (!userId) {
      return errorResponse(res, "Not authenticated", 401);
    }

    const subs = await Subscription.find({ userId }).sort({
      createdAt: -1,
    });

    return successResponse(
      res,
      { subscriptions: subs },
      "Subscriptions fetched"
    );

  } catch (error) {
    return errorResponse(res, error.message, 500);
  }
};