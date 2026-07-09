import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

/**
 * Seed script to create a test user, categories, payments and 50 expense/income records.
 * - Creates one user with hashed password
 * - Creates several categories (expense + income)
 * - Creates several payment methods
 * - Inserts 50 expense/income records distributed across categories and payments
 */

const SALT_ROUNDS = 10; // bcrypt salt rounds for hashing passwords

/**
 * Create or return existing user by email.
 * @param email - user email
 * @param name - user name
 * @param password - plain password
 */
async function createTestUser(email: string, name: string, password: string) {
  // Try to find existing user first
  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    return existing;
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      email,
      name,
      passwordHash,
      authProvider: "local",
    },
  });

  return user;
}

/**
 * Create categories (expense and income) for a user.
 * Returns created categories map by name.
 */
async function createCategories(userId: number) {
  const categories = [
    { categoryName: "Food", categoryType: "expense" },
    { categoryName: "Transport", categoryType: "expense" },
    { categoryName: "Groceries", categoryType: "expense" },
    { categoryName: "Entertainment", categoryType: "expense" },
    { categoryName: "Salary", categoryType: "income" },
    { categoryName: "Bonus", categoryType: "income" },
  ];

  const result: Record<string, any> = {};

  for (const c of categories) {
    const created = await prisma.category.upsert({
      where: { userId_categoryName: { userId, categoryName: c.categoryName } as any },
      update: {},
      create: {
        userId,
        categoryName: c.categoryName,
        categoryType: c.categoryType,
      },
    });

    result[c.categoryName] = created;
  }

  return result;
}

/**
 * Create payment methods for a user.
 */
async function createPayments(userId: number) {
  const payments = ["Cash", "Credit Card", "Bank Transfer", "Mobile Pay"];
  const result: Record<string, any> = {};

  for (const p of payments) {
    const created = await prisma.payment.upsert({
      where: { userId_paymentMethod: { userId, paymentMethod: p } as any },
      update: {},
      create: { userId, paymentMethod: p },
    });

    result[p] = created;
  }

  return result;
}

/**
 * Generate 50 expense/income records distributed across categories and payments.
 * @param userId - owner user id
 * @param categories - map of category objects
 * @param payments - map of payment objects
 */
async function createExpenses(userId: number, categories: Record<string, any>, payments: Record<string, any>) {
  const recordsCount = 50;
  const createdRecords = [];

  // Helper to pick random element
  const pick = <T,>(arr: T[]) => arr[Math.floor(Math.random() * arr.length)];

  const expenseCatNames = Object.values(categories)
    .filter((c: any) => c.categoryType === "expense")
    .map((c: any) => c.categoryName);
  const incomeCatNames = Object.values(categories)
    .filter((c: any) => c.categoryType === "income")
    .map((c: any) => c.categoryName);

  for (let i = 0; i < recordsCount; i++) {
    // Spread dates over last 90 days
    const daysAgo = Math.floor(Math.random() * 90);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);

    // Randomly choose income (20%) or expense (80%)
    const isIncome = Math.random() < 0.2;

    const categoryName = isIncome ? pick(incomeCatNames) : pick(expenseCatNames);
    const category = categories[categoryName];

    const payment = pick(Object.values(payments));

    const amount = isIncome ? Math.floor(Math.random() * 500000) + 1000 : Math.floor(Math.random() * 20000) + 100;

    const note = isIncome ? `Income ${i + 1}` : `Expense ${i + 1}`;

    const rec = await prisma.expense.create({
      data: {
        userId,
        expenseDate: date,
        categoryId: category.categoryId,
        amount,
        paymentId: payment.paymentId,
        note,
      },
    });

    createdRecords.push(rec);
  }

  return createdRecords;
}

/**
 * Main seeding function.
 */
async function main() {
  // Create test user
  const testEmail = "seed@test.local";
  const testUser = await createTestUser(testEmail, "Seed User", "password123");

  // Create categories and payments
  const categories = await createCategories(testUser.id);
  const payments = await createPayments(testUser.id);

  // Create expenses/incomes
  const expenses = await createExpenses(testUser.id, categories, payments);

  console.log(`Seeded user id=${testUser.id}. Created ${Object.keys(categories).length} categories, ${Object.keys(payments).length} payments, ${expenses.length} expenses.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
