/**
 * @file payment.validator.ts
 * @description Validator Zod cho các endpoint Payment Method, theo đúng pattern
 * của category.validator.ts (Route -> Validator -> Controller -> Service -> Prisma).
 * @module validators/payment.validator
 */
import { NextFunction, Request, Response } from "express";
import { z, ZodSchema } from "zod";
import { ApiError } from "../utils/ApiError";

/**
 * paymentBodySchema
 * @description Schema xác thực body khi tạo/cập nhật payment method.
 * paymentMethod: bắt buộc, min 1, max 50 ký tự (theo validation-rules.md)
 */
export const paymentBodySchema = z.object({
  paymentMethod: z
    .string()
    .trim()
    .min(1, "Payment method is required")
    .max(50, "Payment method must be at most 50 characters"),
});

/**
 * paymentParamsSchema
 * @description Schema xác thực param :id, ép kiểu về số nguyên dương.
 */
export const paymentParamsSchema = z.object({
  id: z.coerce.number().int().positive("Payment id must be a positive integer"),
});

/**
 * validateBody
 * @description Higher-order function tạo middleware validate cho body request theo schema truyền vào.
 * @param schema - Zod schema dùng để validate
 * @returns Middleware Express
 */
const validateBody =
  (schema: ZodSchema) =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const message = result.error.issues[0]?.message ?? "Invalid request body";
      next(new ApiError(400, "VALIDATION_ERROR", message));
      return;
    }

    // Gán lại body đã parse (đã trim) để controller nhận dữ liệu sạch
    req.body = result.data;
    next();
  };

/**
 * validateParams
 * @description Higher-order function tạo middleware validate cho route params.
 * @param schema - Zod schema dùng để validate
 * @returns Middleware Express
 */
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

// Middleware export sẵn dùng cho route
export const validatePaymentBody = validateBody(paymentBodySchema);
export const validatePaymentParams = validateParams(paymentParamsSchema);

// Type inferred từ schema để dùng ở service/controller (không dùng any)
export type PaymentInput = z.infer<typeof paymentBodySchema>;
export type PaymentParams = z.infer<typeof paymentParamsSchema>;