import type { Response } from "express";

/** Recursively converts BigInt values to strings so JSON.stringify never throws. */
export function serializeData<T>(value: T): unknown {
  if (typeof value === "bigint") {
    return value.toString();
  }
  if (value instanceof Date || value === null || typeof value !== "object") {
    return value;
  }
  if (Array.isArray(value)) {
    return value.map((item) => serializeData(item));
  }
  const result: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    result[key] = serializeData(val);
  }
  return result;
}

interface SuccessOptions<T> {
  statusCode?: number;
  message?: string;
  data?: T;
}

export function sendSuccess<T>(res: Response, options: SuccessOptions<T> = {}) {
  const { statusCode = 200, message = "Success", data } = options;
  const payload: Record<string, unknown> = {
    status: "Success",
    message,
  };
  if (data !== undefined) {
    payload.data = serializeData(data);
  }
  return res.status(statusCode).json(payload);
}

interface ErrorOptions {
  statusCode?: number;
  code: string;
  message: string;
  details?: unknown;
}

export function sendError(res: Response, options: ErrorOptions) {
  const { statusCode = 500, code, message, details } = options;
  const payload: Record<string, unknown> = {
    status: "Error",
    code,
    message,
  };
  if (details !== undefined) {
    payload.details = serializeData(details);
  }
  return res.status(statusCode).json(payload);
}
