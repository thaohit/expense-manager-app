import { NextFunction, Request, Response } from "express";
import {
  createCategory,
  deleteCategory,
  listCategories,
  updateCategory,
} from "../services/category.service";
import { ApiError } from "../utils/ApiError";
import { successResponse } from "../utils/response";
import { CategoryInput } from "../validators/category.validator";

const getAuthUserId = (req: Request): number => {
  if (!req.authUser) {
    throw new ApiError(401, "UNAUTHORIZED", "Authorization token is required");
  }

  return req.authUser.id;
};

export const create = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const category = await createCategory(userId, req.body as CategoryInput);

    res.status(201).json(successResponse({ category }));
  } catch (error) {
    next(error);
  }
};

export const list = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const categories = await listCategories(userId);

    res.status(200).json(successResponse({ categories }));
  } catch (error) {
    next(error);
  }
};

export const update = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const categoryId = Number(req.params.id);
    const category = await updateCategory(
      userId,
      categoryId,
      req.body as CategoryInput,
    );

    res.status(200).json(successResponse({ category }));
  } catch (error) {
    next(error);
  }
};

export const remove = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const categoryId = Number(req.params.id);
    const category = await deleteCategory(userId, categoryId);

    res.status(200).json(successResponse({ category }));
  } catch (error) {
    next(error);
  }
};
