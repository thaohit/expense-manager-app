import { NextFunction, Request, Response } from "express";
import { z, ZodSchema } from "zod";
import { ApiError } from "../utils/ApiError";

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format")
  .refine((value) => !Number.isNaN(Date.parse(value)), "Date must be a valid date");

const expenseBodySchema = z.object({
  date: dateSchema,
  categoryId: z.coerce.number().int().positive("Category id must be a positive integer"),
  amount: z
    .number()
    .int("Amount must be an integer")
    .positive("Amount must be greater than 0")
    .max(999999999, "Amount must be at most 999999999"),
  paymentId: z.coerce.number().int().positive("Payment id must be a positive integer"),
  note: z.string().trim().max(255, "Note must be at most 255 characters").optional(),
});

const expenseParamsSchema = z.object({
  id: z.coerce.number().int().positive("Expense id must be a positive integer"),
});

const expenseQuerySchema = z.object({
  page: z.coerce.number().int().positive().optional(),
  limit: z.coerce.number().int().positive().optional(),
  year: z.coerce.number().int().positive().optional(),
  month: z.coerce.number().int().min(1).max(12).optional(),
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

const validateQuery =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid query parameters";
      next(new ApiError(400, "VALIDATION_ERROR", message));
      return;
    }

    req.query = result.data as Record<string, string>;
    next();
  };

export const validateExpenseBody = validateBody(expenseBodySchema);
export const validateExpenseParams = validateParams(expenseParamsSchema);
export const validateExpenseQuery = validateQuery(expenseQuerySchema);

export type ExpenseInput = z.infer<typeof expenseBodySchema>;
export type ExpenseParams = z.infer<typeof expenseParamsSchema>;
export type ExpenseListQuery = z.infer<typeof expenseQuerySchema>;
