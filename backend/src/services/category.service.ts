import { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { ApiError } from "../utils/ApiError";
import { CategoryInput } from "../validators/category.validator";

type CategoryResult = {
  categoryId: number;
  userId: number;
  categoryName: string;
  categoryType: string;
  icon: string | null;
  color: string | null;
  priority: number;
  note: string;
  createdAt: Date;
};

const categorySelect = {
  categoryId: true,
  userId: true,
  categoryName: true,
  categoryType: true,
  icon: true,
  color: true,
  priority: true,
  note: true,
  createdAt: true,
};

const ensureUniqueCategoryName = async (
  userId: number,
  categoryName: string,
  ignoredCategoryId?: number,
): Promise<void> => {
  const existingCategory = await prisma.category.findFirst({
    where: {
      userId,
      categoryName,
      ...(ignoredCategoryId ? { NOT: { categoryId: ignoredCategoryId } } : {}),
    },
  });

  if (existingCategory) {
    throw new ApiError(
      409,
      "CATEGORY_ALREADY_EXISTS",
      "Category name already exists",
    );
  }
};

const findOwnedCategory = async (
  userId: number,
  categoryId: number,
): Promise<CategoryResult> => {
  const category = await prisma.category.findFirst({
    where: {
      userId,
      categoryId,
    },
    select: categorySelect,
  });

  if (!category) {
    throw new ApiError(404, "CATEGORY_NOT_FOUND", "Category not found");
  }

  return category;
};

export const createCategory = async (
  userId: number,
  data: CategoryInput,
): Promise<CategoryResult> => {
  await ensureUniqueCategoryName(userId, data.categoryName);

  const createData: Prisma.CategoryUncheckedCreateInput = {
    userId,
    categoryName: data.categoryName,
    categoryType: data.categoryType,
  };

  if (data.icon !== undefined) {
    createData.icon = data.icon;
  }

  if (data.color !== undefined) {
    createData.color = data.color;
  }

  if (data.priority !== undefined) {
    createData.priority = data.priority;
  }

  if (data.note !== undefined) {
    createData.note = data.note;
  }

  return prisma.category.create({
    data: createData,
    select: categorySelect,
  });
};

export const listCategories = async (
  userId: number,
): Promise<CategoryResult[]> => {
  return prisma.category.findMany({
    where: { userId },
    orderBy: [
      { priority: "asc" },
      { createdAt: "desc" },
    ],
    select: categorySelect,
  });
};

export const updateCategory = async (
  userId: number,
  categoryId: number,
  data: CategoryInput,
): Promise<CategoryResult> => {
  await findOwnedCategory(userId, categoryId);
  await ensureUniqueCategoryName(userId, data.categoryName, categoryId);

  const updateData: Prisma.CategoryUncheckedUpdateInput = {
    categoryName: data.categoryName,
    categoryType: data.categoryType,
  };

  if (data.icon !== undefined) {
    updateData.icon = data.icon;
  }

  if (data.color !== undefined) {
    updateData.color = data.color;
  }

  if (data.priority !== undefined) {
    updateData.priority = data.priority;
  }

  if (data.note !== undefined) {
    updateData.note = data.note;
  }

  return prisma.category.update({
    where: { categoryId },
    data: updateData,
    select: categorySelect,
  });
};

export const deleteCategory = async (
  userId: number,
  categoryId: number,
): Promise<CategoryResult> => {
  await findOwnedCategory(userId, categoryId);

  return prisma.category.delete({
    where: { categoryId },
    select: categorySelect,
  });
};
