import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { createSubscriptionCheckout, getMySubscriptions } from "../controllers/subscriptionController.js";

// Alias routes to match requested API shape:
// POST /api/subscription/subscribe
// GET  /api/subscription/user
const router = express.Router();

router.post("/subscribe", protect, createSubscriptionCheckout);
router.get("/user", protect, getMySubscriptions);

export default router;

