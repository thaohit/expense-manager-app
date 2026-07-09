import { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";
import { ApiError } from "../utils/ApiError";
import {
  loginSchema,
  registerSchema,
  LoginInput,
  RegisterInput,
} from "../validations/auth.validation";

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

export const validateRegister = validateBody(registerSchema);
export const validateLogin = validateBody(loginSchema);

export type { RegisterInput, LoginInput };
