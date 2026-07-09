import { NextFunction, Request, Response } from "express";
import {
  categoryBreakdown as getCategoryBreakdown,
  monthlySummary as getMonthlySummary,
  overview as getOverview,
} from "../services/analytics.service.ts";
import { ApiError } from "../utils/ApiError";
import { successResponse } from "../utils/response";

const getAuthUserId = (req: Request): number => {
  if (!req.authUser) {
    throw new ApiError(401, "UNAUTHORIZED", "Authorization token is required");
  }

  return req.authUser.id;
};

export const monthlySummary = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const year = Number(req.query.year);
    const month = Number(req.query.month);
    const summary = await getMonthlySummary(userId, year, month);

    res.status(200).json(successResponse({ summary }));
  } catch (error) {
    next(error);
  }
};

export const categoryBreakdown = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const year = Number(req.query.year);
    const month = Number(req.query.month);
    const breakdown = await getCategoryBreakdown(userId, year, month);

    res.status(200).json(successResponse({ breakdown }));
  } catch (error) {
    next(error);
  }
};

export const overview = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const year = Number(req.query.year);
    const month = req.query.month ? Number(req.query.month) : undefined;
    const overviewData = await getOverview(userId, year, month);

    res.status(200).json(successResponse({ overview: overviewData }));
  } catch (error) {
    next(error);
  }
};