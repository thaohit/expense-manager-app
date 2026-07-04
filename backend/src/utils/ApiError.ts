/**
 * @file ApiError.ts
 * @description Đây là một module tiện ích để định nghĩa một lớp lỗi tùy chỉnh `ApiError` trong ứng dụng. Lớp này mở rộng từ lớp `Error` của JavaScript và thêm các thuộc tính `statusCode` và `code` để cung cấp thông tin chi tiết về lỗi, giúp dễ dàng xử lý và phản hồi lỗi trong API.
 * @author Anh Hit
 * @module utils/ApiError
 */
export class ApiError extends Error {
  statusCode: number;
  code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
  }
}