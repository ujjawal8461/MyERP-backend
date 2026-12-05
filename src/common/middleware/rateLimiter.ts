import rateLimit from "express-rate-limit";
import { ErrorCode } from "../errors/AppError.js";
import { sendError } from "../utils/response.js";

/** Standard rate limiter for /api routes. */
export const apiRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler: (_req, res) => {
    sendError(res, {
      statusCode: 429,
      code: ErrorCode.TOO_MANY_REQUESTS,
      message: "Too many requests, please try again later",
    });
  },
});
