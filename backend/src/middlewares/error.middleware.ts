/**
 * @file error.middleware.ts
 * @description Đây là một middleware xử lý lỗi trong ứng dụng Express.
 * * Nó kiểm tra xem lỗi có phải là một thể hiện của lớp `ApiError` hay không và phản hồi lỗi tương ứng với mã trạng thái và thông tin lỗi. Nếu lỗi không phải là `ApiError`, nó sẽ ghi log lỗi và trả về phản hồi lỗi 500.
 * @author Anh Hit
 * @module middlewares/error.middleware
 */
import { NextFunction, Request, Response } from "express";
import { ApiError } from "../utils/ApiError";
import { errorResponse } from "../utils/response";

export const errorMiddleware = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (error instanceof ApiError) {
    return res.status(error.statusCode).json(
      errorResponse(error.code, error.message)
    );
  }

  console.error(error);

  return res.status(500).json(
    errorResponse(
      "INTERNAL_SERVER_ERROR",
      "Something went wrong"
    )
  );
};