/**
 * @file payment.controller.ts
 * @description Controller cho Payment Method — chỉ xử lý req/res/status code,
 * business logic nằm ở payment.service.ts (theo backend-architecture.md).
 * @module controllers/payment.controller
 */
import { NextFunction, Request, Response } from "express";
import {
  createPayment,
  deletePayment,
  listPayments,
  updatePayment,
} from "../services/payment.service";
import { ApiError } from "../utils/ApiError";
import { successResponse } from "../utils/response";
import { PaymentInput } from "../validators/payment.validator";

/**
 * getAuthUserId
 * @description Lấy userId từ req.authUser (được gắn bởi authMiddleware), ném lỗi 401 nếu thiếu.
 * @param req - Request đã qua authMiddleware
 * @returns userId của người dùng đã xác thực
 */
const getAuthUserId = (req: Request): number => {
  if (!req.authUser) {
    throw new ApiError(401, "UNAUTHORIZED", "Authorization token is required");
  }

  return req.authUser.id;
};

/**
 * create
 * @description Xử lý POST /api/payments — tạo payment method mới.
 */
export const create = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const payment = await createPayment(userId, req.body as PaymentInput);

    res.status(201).json(successResponse({ payment }));
  } catch (error) {
    next(error);
  }
};

/**
 * list
 * @description Xử lý GET /api/payments — liệt kê payment method của user hiện tại.
 */
export const list = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const payments = await listPayments(userId);

    res.status(200).json(successResponse({ payments }));
  } catch (error) {
    next(error);
  }
};

/**
 * update
 * @description Xử lý PUT /api/payments/:id — cập nhật payment method.
 */
export const update = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const paymentId = Number(req.params.id);
    const payment = await updatePayment(
      userId,
      paymentId,
      req.body as PaymentInput,
    );

    res.status(200).json(successResponse({ payment }));
  } catch (error) {
    next(error);
  }
};

/**
 * remove
 * @description Xử lý DELETE /api/payments/:id — xóa payment method.
 */
export const remove = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const userId = getAuthUserId(req);
    const paymentId = Number(req.params.id);
    const payment = await deletePayment(userId, paymentId);

    res.status(200).json(successResponse({ payment }));
  } catch (error) {
    next(error);
  }
};