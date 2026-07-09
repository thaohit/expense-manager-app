/**
 * @file payment.service.ts
 * @description Business logic cho Payment Method: tạo, liệt kê, cập nhật, xóa.
 * Đảm bảo mỗi payment method thuộc về đúng user (ownership) và không trùng tên
 * trong phạm vi 1 user (unique(userId, paymentMethod) - theo db.md).
 * @module services/payment.service
 */
import prisma from "../config/prisma";
import { ApiError } from "../utils/ApiError";
import { PaymentInput } from "../validators/payment.validator";

/**
 * PaymentResult
 * @description Shape dữ liệu payment trả về cho client (map field DB -> camelCase).
 */
type PaymentResult = {
  paymentId: number;
  userId: number;
  paymentMethod: string;
  createdAt: Date;
};

// Các field cần select khi query, tránh lộ dữ liệu thừa
const paymentSelect = {
  paymentId: true,
  userId: true,
  paymentMethod: true,
  createdAt: true,
};

/**
 * ensureUniquePaymentMethod
 * @description Kiểm tra payment method đã tồn tại cho user hay chưa, ném lỗi 409 nếu trùng.
 * @param userId - id của user sở hữu payment method
 * @param paymentMethod - tên phương thức thanh toán cần kiểm tra
 * @param ignoredPaymentId - id payment cần bỏ qua khi update (chính nó)
 */
const ensureUniquePaymentMethod = async (
  userId: number,
  paymentMethod: string,
  ignoredPaymentId?: number,
): Promise<void> => {
  const existingPayment = await prisma.payment.findFirst({
    where: {
      userId,
      paymentMethod,
      ...(ignoredPaymentId ? { NOT: { paymentId: ignoredPaymentId } } : {}),
    },
  });

  if (existingPayment) {
    throw new ApiError(
      409,
      "PAYMENT_ALREADY_EXISTS",
      "Payment method already exists",
    );
  }
};

/**
 * findOwnedPayment
 * @description Tìm payment method thuộc về user, ném lỗi 404 nếu không tìm thấy hoặc không thuộc user.
 * @param userId - id của user đang thao tác
 * @param paymentId - id của payment method cần tìm
 * @returns PaymentResult nếu tồn tại và thuộc user
 */
const findOwnedPayment = async (
  userId: number,
  paymentId: number,
): Promise<PaymentResult> => {
  const payment = await prisma.payment.findFirst({
    where: {
      userId,
      paymentId,
    },
    select: paymentSelect,
  });

  if (!payment) {
    throw new ApiError(404, "PAYMENT_NOT_FOUND", "Payment method not found");
  }

  return payment;
};

/**
 * createPayment
 * @description Tạo mới payment method cho user, kiểm tra trùng lặp trước khi tạo.
 * @param userId - id của user sở hữu
 * @param data - dữ liệu payment method đã qua validate
 * @returns PaymentResult vừa tạo
 */
export const createPayment = async (
  userId: number,
  data: PaymentInput,
): Promise<PaymentResult> => {
  await ensureUniquePaymentMethod(userId, data.paymentMethod);

  return prisma.payment.create({
    data: {
      userId,
      paymentMethod: data.paymentMethod,
    },
    select: paymentSelect,
  });
};

/**
 * listPayments
 * @description Liệt kê toàn bộ payment method của user, sắp xếp mới nhất trước.
 * @param userId - id của user cần liệt kê
 * @returns Danh sách PaymentResult
 */
export const listPayments = async (
  userId: number,
): Promise<PaymentResult[]> => {
  return prisma.payment.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
    select: paymentSelect,
  });
};

/**
 * updatePayment
 * @description Cập nhật payment method, kiểm tra sở hữu và trùng lặp trước khi update.
 * @param userId - id của user đang thao tác
 * @param paymentId - id của payment method cần cập nhật
 * @param data - dữ liệu mới đã qua validate
 * @returns PaymentResult sau khi cập nhật
 */
export const updatePayment = async (
  userId: number,
  paymentId: number,
  data: PaymentInput,
): Promise<PaymentResult> => {
  await findOwnedPayment(userId, paymentId);
  await ensureUniquePaymentMethod(userId, data.paymentMethod, paymentId);

  return prisma.payment.update({
    where: { paymentId },
    data: { paymentMethod: data.paymentMethod },
    select: paymentSelect,
  });
};

/**
 * deletePayment
 * @description Xóa payment method sau khi xác nhận sở hữu.
 * @param userId - id của user đang thao tác
 * @param paymentId - id của payment method cần xóa
 * @returns PaymentResult đã bị xóa
 */
export const deletePayment = async (
  userId: number,
  paymentId: number,
): Promise<PaymentResult> => {
  await findOwnedPayment(userId, paymentId);

  return prisma.payment.delete({
    where: { paymentId },
    select: paymentSelect,
  });
};