import { logger } from "../utils/logger.js";

export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not Found: ${req.method} ${req.originalUrl}`));
};

// eslint-disable-next-line no-unused-vars
export const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  logger.error("Unhandled error:", err);
  res.status(statusCode).json({
    success: false,
    message: err?.message || "Internal Server Error",
  });
};

