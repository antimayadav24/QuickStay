import dotenv from "dotenv";
dotenv.config();
import express from "express";
import "dotenv/config";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./configs/db.js";
import { clerkMiddleware } from "@clerk/express";

import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import roomRouter from "./routes/roomRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import subscriptionRouter from "./routes/subscriptionRoutes.js";
import subscriptionAliasRouter from "./routes/subscriptionAliasRoutes.js";

import clerkWebhooks from "./controllers/clerkWebhooks.js";
import connectCloudinary from "./configs/cloudinary.js";
import { stripeWebhooks } from "./controllers/stripeWebhooks.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import { sanitizeRequest } from "./middleware/sanitizeMiddleware.js";

connectDB();
connectCloudinary();

const app = express();

// ========================
// ✅ Stripe webhook (RAW BODY) FIRST
// ========================
app.post(
    "/api/stripe",
    express.raw({ type: "application/json" }),
    stripeWebhooks
);

// ========================
// ✅ CORS (ALLOW FRONTEND)
// ========================
app.use(cors({
    origin: "http://localhost:5174",
    credentials: true
}));

// Manual header fallback (helps when proxies/middlewares interfere)
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "http://localhost:5174");
    res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept, Authorization");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Credentials", "true");
    next();
});

// Preflight
app.options(/.*/, cors({
    origin: "http://localhost:5174",
    credentials: true
}));

// ========================
// IMPORTANT ORDER FIX
// ========================
app.use(helmet());
app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: Number(process.env.RATE_LIMIT_MAX || 300),
        standardHeaders: "draft-7",
        legacyHeaders: false,
    })
);
app.use(express.json());
app.use(sanitizeRequest);
app.use(requestLogger);
app.use(clerkMiddleware());

// ========================
// ROUTES
// ========================
app.use("/api/clerk", clerkWebhooks);

app.get("/", (req, res) => res.send("API working"));

app.use("/api/user", userRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/subscriptions", subscriptionRouter);
app.use("/api/subscription", subscriptionAliasRouter);

// ========================
app.use(notFound);
app.use(errorHandler);

// ========================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server running on", PORT));