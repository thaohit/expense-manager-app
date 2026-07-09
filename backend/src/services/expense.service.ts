import { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { ApiError } from "../utils/ApiError";
import { ExpenseInput, ExpenseListQuery } from "../validators/expense.validator";

type ExpenseResult = {
  expenseId: number;
  userId: number;
  expenseDate: Date;
  categoryId: number;
  amount: number;
  note: string;
  paymentId: number;
  createdAt: Date;
  updatedAt: Date;
};

const expenseSelect = {
  expenseId: true,
  userId: true,
  expenseDate: true,
  categoryId: true,
  amount: true,
  note: true,
  paymentId: true,
  createdAt: true,
  updatedAt: true,
};

const findOwnedCategory = async (
  userId: number,
  categoryId: number,
): Promise<void> => {
  const category = await prisma.category.findFirst({
    where: { userId, categoryId },
  });

  if (!category) {
    throw new ApiError(404, "CATEGORY_NOT_FOUND", "Category not found");
  }
};

const findOwnedPayment = async (
  userId: number,
  paymentId: number,
): Promise<void> => {
  const payment = await prisma.payment.findFirst({
    where: { userId, paymentId },
  });

  if (!payment) {
    throw new ApiError(404, "PAYMENT_NOT_FOUND", "Payment not found");
  }
};

const findOwnedExpense = async (
  userId: number,
  expenseId: number,
): Promise<ExpenseResult> => {
  const expense = await prisma.expense.findFirst({
    where: { userId, expenseId },
    select: expenseSelect,
  });

  if (!expense) {
    throw new ApiError(404, "EXPENSE_NOT_FOUND", "Expense not found");
  }

  return expense;
};

const buildDateRange = (year: number, month?: number) => {
  const startDate = new Date(year, month ? month - 1 : 0, 1);
  const endDate = month
    ? new Date(year, month, 1)
    : new Date(year + 1, 0, 1);

  return { startDate, endDate };
};

export const createExpense = async (
  userId: number,
  data: ExpenseInput,
): Promise<ExpenseResult> => {
  await findOwnedCategory(userId, data.categoryId);
  await findOwnedPayment(userId, data.paymentId);

  return prisma.expense.create({
    data: {
      userId,
      expenseDate: new Date(data.date),
      categoryId: data.categoryId,
      amount: data.amount,
      paymentId: data.paymentId,
      note: data.note ?? "",
    },
    select: expenseSelect,
  });
};

export const listExpenses = async (
  userId: number,
  query: ExpenseListQuery,
): Promise<{ data: ExpenseResult[]; pagination: { page: number; limit: number; total: number } }> => {
  const page = query.page ?? 1;
  const limit = query.limit ?? 20;
  const offset = (page - 1) * limit;

  const where: Prisma.ExpenseWhereInput = { userId };

  if (query.year !== undefined) {
    const { startDate, endDate } = buildDateRange(query.year, query.month);
    where.expenseDate = {
      gte: startDate,
      lt: endDate,
    };
  }

  const total = await prisma.expense.count({ where });

  const data = await prisma.expense.findMany({
    where,
    orderBy: { expenseDate: "desc" },
    skip: offset,
    take: limit,
    select: expenseSelect,
  });

  return {
    data,
    pagination: {
      page,
      limit,
      total,
    },
  };
};

export const updateExpense = async (
  userId: number,
  expenseId: number,
  data: ExpenseInput,
): Promise<ExpenseResult> => {
  await findOwnedExpense(userId, expenseId);
  await findOwnedCategory(userId, data.categoryId);
  await findOwnedPayment(userId, data.paymentId);

  return prisma.expense.update({
    where: { expenseId },
    data: {
      expenseDate: new Date(data.date),
      categoryId: data.categoryId,
      amount: data.amount,
      paymentId: data.paymentId,
      note: data.note ?? "",
    },
    select: expenseSelect,
  });
};

export const deleteExpense = async (
  userId: number,
  expenseId: number,
): Promise<ExpenseResult> => {
  await findOwnedExpense(userId, expenseId);

  return prisma.expense.delete({
    where: { expenseId },
    select: expenseSelect,
  });
};