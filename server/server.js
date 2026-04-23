import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import connectDB from "./configs/db.js";
import connectCloudinary from "./configs/cloudinary.js";

import { clerkMiddleware } from "@clerk/express";

import userRouter from "./routes/userRoutes.js";
import hotelRouter from "./routes/hotelRoutes.js";
import roomRouter from "./routes/roomRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import subscriptionRouter from "./routes/subscriptionRoutes.js";
import subscriptionAliasRouter from "./routes/subscriptionAliasRoutes.js";
import marketingRouter from "./routes/marketingRoutes.js";

import clerkWebhooks from "./controllers/clerkWebhooks.js";
import { stripeWebhooks } from "./controllers/stripeWebhooks.js";

import { requestLogger } from "./middleware/requestLogger.js";
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";
import { sanitizeRequest } from "./middleware/sanitizeMiddleware.js";

connectDB();
connectCloudinary();

const app = express();

/* ========================
   STRIPE WEBHOOK (RAW BODY FIRST)
======================== */
app.post(
    "/api/stripe",
    express.raw({ type: "application/json" }),
    stripeWebhooks
);

/* ========================
   CORS (FIXED FOR LOCAL + VERCEL + RENDER)
======================== */
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://quickstay-jet.vercel.app",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

/* ========================
   SECURITY HEADERS
======================== */
app.use(helmet());

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 300,
    })
);

/* ========================
   GLOBAL MIDDLEWARE
======================== */
app.use(express.json());
app.use(sanitizeRequest);
app.use(requestLogger);
app.use(clerkMiddleware());

/* ========================
   ROUTES
======================== */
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
app.use("/api/marketing", marketingRouter);

/* ========================
   ERROR HANDLING
======================== */
app.use(notFound);
app.use(errorHandler);

/* ========================
   START SERVER
======================== */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server running on", PORT);
});