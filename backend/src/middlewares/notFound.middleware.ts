/**
 * @file notFound.middleware.ts
 * @description Đây là một middleware xử lý lỗi 404 trong ứng dụng Express.
 * * Nó được sử dụng để bắt các yêu cầu đến các route không tồn tại và trả về phản hồi lỗi 404 với thông tin lỗi chuẩn hóa.
 * @author Anh Hit
 * @module middlewares/notFound.middleware
 */
import { Request, Response } from "express";

export const notFoundMiddleware = (
  req: Request,
  res: Response
) => {
  return res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: "Route not found",
    },
  });
};