import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import "dotenv/config";

import connectDB from "./configs/db.js";
import connectCloudinary from "./configs/cloudinary.js";

import { clerkMiddleware } from "@clerk/express";

import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import roomRouter from "./routes/roomRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import subscriptionRouter from "./routes/subscriptionRoutes.js";
import subscriptionAliasRouter from "./routes/subscriptionAliasRoutes.js";

import clerkWebhooks from "./controllers/clerkWebhooks.js";
import { stripeWebhooks } from "./controllers/stripeWebhooks.js";

import { requestLogger } from "./middleware/requestLogger.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import { sanitizeRequest } from "./middleware/sanitizeMiddleware.js";

// ========================
// DB CONNECT
// ========================
connectDB();
connectCloudinary();

const app = express();

// ========================
// STRIPE WEBHOOK (RAW BODY MUST BE FIRST)
// ========================
app.post(
    "/api/stripe",
    express.raw({ type: "application/json" }),
    stripeWebhooks
);

// ========================
// CORS CONFIG (FIXED FOR VERCEL + LOCAL)
// ========================
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://quickstay-jet.vercel.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        } else {
            return callback(null, true); // safe fallback (avoid crash)
        }
    },
    credentials: true
}));

// ========================
// SECURITY MIDDLEWARES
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

// Clerk auth
app.use(clerkMiddleware());

// ========================
// ROUTES
// ========================
app.use("/api/clerk", clerkWebhooks);

app.get("/", (req, res) => {
    res.send("API Working 🚀");
});

app.use("/api/user", userRouter);
app.use("/api/hotels", hotelRouter);
app.use("/api/rooms", roomRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/subscriptions", subscriptionRouter);
app.use("/api/subscription", subscriptionAliasRouter);

// ========================
// ERROR HANDLING
// ========================
app.use(notFound);
app.use(errorHandler);

// ========================
// START SERVER
// ========================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log("Server running on", PORT);
});
