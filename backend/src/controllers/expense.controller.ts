import { NextFunction, Request, Response } from "express";
import {
  createExpense,
  deleteExpense,
  listExpenses,
  updateExpense,
} from "../services/expense.service";
import { ApiError } from "../utils/ApiError";
import { successResponse } from "../utils/response";
import { ExpenseInput } from "../validators/expense.validator";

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
    const expense = await createExpense(userId, req.body as ExpenseInput);

    res.status(201).json(successResponse({ expense }));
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
    const filters = req.query;
    const expenses = await listExpenses(userId, filters as Record<string, unknown>);

    res.status(200).json(successResponse(expenses));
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
    const expenseId = Number(req.params.id);
    const expense = await updateExpense(userId, expenseId, req.body as ExpenseInput);

    res.status(200).json(successResponse({ expense }));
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
    const expenseId = Number(req.params.id);
    const expense = await deleteExpense(userId, expenseId);

    res.status(200).json(successResponse({ expense }));
  } catch (error) {
    next(error);
  }
};