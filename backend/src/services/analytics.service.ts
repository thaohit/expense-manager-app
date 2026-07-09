import prisma from "../config/prisma";
import { ApiError } from "../utils/ApiError";

export const monthlySummary = async (
  userId: number,
  year: number,
  month: number,
): Promise<{ totalIncome: number; totalExpense: number; month: number; year: number }> => {
  if (Number.isNaN(year) || Number.isNaN(month)) {
    throw new ApiError(400, "VALIDATION_ERROR", "Year and month are required");
  }

  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 1);

  const totalExpense = await prisma.expense.aggregate({
    _sum: { amount: true },
    where: {
      userId,
      expenseDate: {
        gte: startDate,
        lt: endDate,
      },
      category: {
        categoryType: "expense",
      },
    },
  });

  const totalIncome = await prisma.expense.aggregate({
    _sum: { amount: true },
    where: {
      userId,
      expenseDate: {
        gte: startDate,
        lt: endDate,
      },
      category: {
        categoryType: "income",
      },
    },
  });

  return {
    totalIncome: totalIncome._sum.amount ?? 0,
    totalExpense: totalExpense._sum.amount ?? 0,
    month,
    year,
  };
};

export const categoryBreakdown = async (
  userId: number,
  year: number,
  month: number,
): Promise<{ categoryId: number; categoryName: string; total: number }[]> => {
  if (Number.isNaN(year) || Number.isNaN(month)) {
    throw new ApiError(400, "VALIDATION_ERROR", "Year and month are required");
  }

  const startDate = new Date(year, month - 1, 1);
  const endDate = new Date(year, month, 1);

  const results = await prisma.$queryRaw<Array<{ category_id: number; category_name: string; total: number }>>`
    SELECT c.category_id, c.category_name, SUM(e.amount) AS total
    FROM expenses e
    JOIN categories c ON e.category_id = c.category_id
    WHERE e.user_id = ${userId}
      AND e.date >= ${startDate}
      AND e.date < ${endDate}
    GROUP BY c.category_id, c.category_name
  `;

  return results.map((item) => ({
    categoryId: item.category_id,
    categoryName: item.category_name,
    total: Number(item.total),
  }));
};

export const overview = async (
  userId: number,
  year: number,
  month?: number,
): Promise<{ totalIncome: number; totalExpense: number; month?: number | undefined; year: number }> => {
  if (Number.isNaN(year)) {
    throw new ApiError(400, "VALIDATION_ERROR", "Year is required");
  }

  const startDate = month ? new Date(year, month - 1, 1) : new Date(year, 0, 1);
  const endDate = month ? new Date(year, month, 1) : new Date(year + 1, 0, 1);

  const totalExpense = await prisma.expense.aggregate({
    _sum: { amount: true },
    where: {
      userId,
      expenseDate: {
        gte: startDate,
        lt: endDate,
      },
      category: {
        categoryType: "expense",
      },
    },
  });

  const totalIncome = await prisma.expense.aggregate({
    _sum: { amount: true },
    where: {
      userId,
      expenseDate: {
        gte: startDate,
        lt: endDate,
      },
      category: {
        categoryType: "income",
      },
    },
  });

  return {
    totalIncome: totalIncome._sum.amount ?? 0,
    totalExpense: totalExpense._sum.amount ?? 0,
    month,
    year,
  };
};