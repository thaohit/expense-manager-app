import { NextFunction, Request, Response } from "express";
import { z, ZodSchema } from "zod";
import { ApiError } from "../utils/ApiError";

const colorSchema = z
  .string()
  .regex(/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, "Color must be a valid hex color");

export const categoryBodySchema = z.object({
  categoryName: z
    .string()
    .trim()
    .min(1, "Category name is required")
    .max(50, "Category name must be at most 50 characters"),
  categoryType: z.enum(["expense", "income"], {
    message: "Category type must be expense or income",
  }),
  icon: z.string().trim().optional(),
  color: colorSchema.optional(),
  priority: z.number().int().optional(),
  note: z.string().trim().optional(),
});

export const categoryParamsSchema = z.object({
  id: z.coerce.number().int().positive("Category id must be a positive integer"),
});

const validateBody =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid request body";
      next(new ApiError(400, "VALIDATION_ERROR", message));
      return;
    }

    // Replace body with parsed data so controller receives trimmed/coerced values.
    req.body = result.data;
    next();
  };

const validateParams =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.params);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid route params";
      next(new ApiError(400, "VALIDATION_ERROR", message));
      return;
    }

    req.params = result.data as Record<string, string>;
    next();
  };

export const validateCategoryBody = validateBody(categoryBodySchema);
export const validateCategoryParams = validateParams(categoryParamsSchema);

export type CategoryInput = z.infer<typeof categoryBodySchema>;
export type CategoryParams = z.infer<typeof categoryParamsSchema>;
