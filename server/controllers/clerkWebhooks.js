import { Webhook } from "svix";
import User from "../models/User.js";
import { errorResponse, successResponse } from "../utils/responses.js";
import { logger } from "../utils/logger.js";

// API Controller Function to Manage Clerk User with database
// POST /api/clerk
const clerkWebhooks = async (req, res) => {
  try {
    if (!process.env.CLERK_WEBHOOK_SECRET) {
      logger.error("CLERK WEBHOOK: missing CLERK_WEBHOOK_SECRET");
      return errorResponse(res, "Webhook not configured", 500);
    }

    // Create a Svix instance with clerk webhook secret.
    const whook = new Webhook(process.env.CLERK_WEBHOOK_SECRET);

    // Getting Headers
    const headers = {
      "svix-id": req.headers["svix-id"],
      "svix-timestamp": req.headers["svix-timestamp"],
      "svix-signature": req.headers["svix-signature"],
    };

    // Verifying Headers
    await whook.verify(JSON.stringify(req.body), headers);

    // Getting Data from request body
    const { data, type } = req.body;

    const userData = {
      _id: data.id,
      email: data.email_addresses[0].email_address,
      username: data.first_name + " " + data.last_name,
      image: data.image_url,
    };

    // Switch Cases for differernt Events
    switch (type) {
      case "user.created": {
        await User.create(userData);
        break;
      }

      case "user.updated": {
        await User.findByIdAndUpdate(data.id, userData);
        break;
      }

      case "user.deleted": {
        await User.findByIdAndDelete(data.id);
        break;
      }

      default:
        break;
    }

    return successResponse(res, {}, "Webhook received");
  } catch (error) {
    logger.error("CLERK WEBHOOK error:", error?.message || error);
    return errorResponse(res, error.message, 400);
  }
};

export default clerkWebhooks;