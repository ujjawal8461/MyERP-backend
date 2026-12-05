import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { logger } from "../../config/logger.js";
import { AppError, ErrorCode, NotFoundError } from "../errors/AppError.js";
import { sendError } from "../utils/response.js";

/** Forwards unmatched routes as a 404 NotFoundError. */
export function notFoundHandler(req: Request, _res: Response, next: NextFunction) {
  next(new NotFoundError(`Route ${req.method} ${req.originalUrl} not found`));
}

/** Centralized Express error-handling middleware. */
export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof AppError) {
    if (err.statusCode >= 500) {
      logger.error({ err, path: req.originalUrl, method: req.method }, err.message);
    } else {
      logger.warn({ code: err.code, path: req.originalUrl, method: req.method }, err.message);
    }
    return sendError(res, {
      statusCode: err.statusCode,
      code: err.code,
      message: err.message,
      details: err.details,
    });
  }

  if (err instanceof ZodError) {
    return sendError(res, {
      statusCode: 400,
      code: ErrorCode.VALIDATION_ERROR,
      message: "Validation failed",
      details: err.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  if (err instanceof SyntaxError && "body" in err) {
    return sendError(res, {
      statusCode: 400,
      code: ErrorCode.BAD_REQUEST,
      message: "Invalid JSON payload",
    });
  }

  logger.error({ err, path: req.originalUrl, method: req.method }, "Unhandled error");
  return sendError(res, {
    statusCode: 500,
    code: ErrorCode.INTERNAL_ERROR,
    message: "Internal server error",
  });
}
