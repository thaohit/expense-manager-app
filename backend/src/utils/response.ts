/**
 * @file response.ts
 * @description Đây là một module tiện ích để định nghĩa các hàm phản hồi API chuẩn trong ứng dụng. Nó cung cấp hai hàm `successResponse` và `errorResponse` để tạo ra các phản hồi thành công và lỗi theo định dạng JSON, giúp chuẩn hóa cách mà API trả về dữ liệu và thông tin lỗi.
 * @author Anh Hit
 * @module utils/response
 */

/**
 * Tạo phản hồi thành công chuẩn hóa.
 * @param {unknown} data - Dữ liệu trả về trong phản hồi.
 * @param {string} [message] - Thông điệp tùy chọn để gửi kèm phản hồi.
 * @returns {object} - Đối tượng phản hồi thành công chuẩn hóa.
 */
export const successResponse = (data: unknown, message?: string): object => {
  return {
    success: true,
    message,
    data,
  };
};

/**
 * Tạo phản hồi lỗi chuẩn hóa.
 * @param {string} code - Mã lỗi.
 * @param {string} message - Thông điệp lỗi.
 * @returns {object} - Đối tượng phản hồi lỗi chuẩn hóa.
 */
export const errorResponse = (code: string, message: string): object => {
  return {
    success: false,
    error: {
      code,
      message,
    },
  };
};
