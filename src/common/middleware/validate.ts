import type { NextFunction, Request, Response } from "express";
import type { ZodType } from "zod";
import { ValidationError } from "../errors/AppError.js";

interface ValidationSchemas {
  body?: ZodType;
  query?: ZodType;
  params?: ZodType;
}

/** Validates request body, query, and params against Zod schemas. */
export function validateRequest(schemas: ValidationSchemas) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const errors: Array<{ location: string; path: string; message: string }> = [];

    for (const location of ["params", "query", "body"] as const) {
      const schema = schemas[location];
      if (!schema) continue;

      const parsed = schema.safeParse(req[location]);
      if (!parsed.success) {
        for (const issue of parsed.error.issues) {
          errors.push({
            location,
            path: issue.path.join("."),
            message: issue.message,
          });
        }
      } else if (location === "body") {
        req.body = parsed.data;
      }
    }

    if (errors.length > 0) {
      return next(new ValidationError("Validation failed", errors));
    }
    return next();
  };
}
