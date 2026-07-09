/**
 * @file notFound.middleware.ts
 * @description Middleware xử lý lỗi 404 trong ứng dụng Express.
 * Bắt các yêu cầu đến route không tồn tại và trả về phản hồi lỗi chuẩn hóa
 * bằng cách tái sử dụng hàm errorResponse (đồng bộ với error.middleware.ts).
 * @author Anh Hit
 * @module middlewares/notFound.middleware
 */
import { Request, Response } from "express";
import { errorResponse } from "../utils/response";

/**
 * notFoundMiddleware
 * @param req - Request object của Express (không dùng trực tiếp nhưng bắt buộc theo signature middleware)
 * @param res - Response object dùng để trả về HTTP 404
 * @returns Response JSON chuẩn hóa với code NOT_FOUND
 */
export const notFoundMiddleware = (
  req: Request,
  res: Response
) => {
  // Dùng chung errorResponse để đảm bảo mọi lỗi (404 lẫn lỗi nghiệp vụ) có cùng shape
  return res.status(404).json(
    errorResponse("NOT_FOUND", "Route not found")
  );
};