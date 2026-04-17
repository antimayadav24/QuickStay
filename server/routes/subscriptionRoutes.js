import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createSubscriptionCheckout, getMySubscriptions } from "../controllers/subscriptionController.js";

const subscriptionRouter = express.Router();

subscriptionRouter.post("/checkout", protect, createSubscriptionCheckout);
subscriptionRouter.get("/me", protect, getMySubscriptions);

export default subscriptionRouter;

