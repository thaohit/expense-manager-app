import { NextFunction, Request, Response } from "express";
import { getCurrentUser, loginUser, registerUser } from "../services/auth.service";
import { ApiError } from "../utils/ApiError";
import { successResponse } from "../utils/response";
import { LoginInput, RegisterInput } from "../validators/auth.validator";

export const register = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await registerUser(req.body as RegisterInput);

    res.status(201).json(successResponse(result));
  } catch (error) {
    next(error);
  }
};

export const login = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const result = await loginUser(req.body as LoginInput);

    res.status(200).json(successResponse(result));
  } catch (error) {
    next(error);
  }
};

export const me = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    if (!req.authUser) {
      throw new ApiError(401, "UNAUTHORIZED", "Authorization token is required");
    }

    const user = await getCurrentUser(req.authUser.id);

    res.status(200).json(successResponse({ user }));
  } catch (error) {
    next(error);
  }
};
