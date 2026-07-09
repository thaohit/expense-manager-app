import { NextFunction, Request, Response } from "express";
import { ParsedQs } from "qs";
import { z, ZodSchema } from "zod";
import { ApiError } from "../utils/ApiError";

const periodQuerySchema = z.object({
  year: z.coerce.number().int().positive("Year is required and must be a positive integer"),
  month: z.coerce.number().int().min(1, "Month must be between 1 and 12").max(12, "Month must be between 1 and 12").optional(),
});

const overviewQuerySchema = z.object({
  year: z.coerce.number().int().positive("Year is required and must be a positive integer"),
  month: z.coerce.number().int().min(1, "Month must be between 1 and 12").max(12, "Month must be between 1 and 12").optional(),
});

const validateQuery =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid query parameters";
      next(new ApiError(400, "VALIDATION_ERROR", message));
      return;
    }

    req.query = result.data as ParsedQs;
    next();
  };

export const validateAnalyticsPeriodQuery = validateQuery(periodQuerySchema);
export const validateAnalyticsOverviewQuery = validateQuery(overviewQuerySchema);

export type AnalyticsPeriodQuery = z.infer<typeof periodQuerySchema>;
export type AnalyticsOverviewQuery = z.infer<typeof overviewQuerySchema>;
