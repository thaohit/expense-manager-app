import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

/**
 * Write object to JSON file under `prisma/exports` directory.
 * @param filename - output filename
 * @param data - serializable data to write
 */
async function writeJson(filename: string, data: unknown) {
  const exportsDir = path.join(__dirname, '..', 'prisma', 'exports');
  if (!fs.existsSync(exportsDir)) {
    fs.mkdirSync(exportsDir, { recursive: true });
  }

  const filePath = path.join(exportsDir, filename);
  await fs.promises.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

/**
 * Export seeded data: users, categories, payments, expenses.
 * - Fetches all records related to the seeded users and writes them to separate JSON files.
 */
async function exportSeededData() {
  // Fetch all users (small dataset) to allow exporting multiple users if present.
  const users = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      authProvider: true,
      avatarUrl: true,
      currency: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  // Fetch categories, payments, expenses
  const categories = await prisma.category.findMany();
  const payments = await prisma.payment.findMany();
  const expenses = await prisma.expense.findMany();

  // Write files
  await writeJson('users.json', users);
  await writeJson('categories.json', categories);
  await writeJson('payments.json', payments);
  await writeJson('expenses.json', expenses);

  return { usersCount: users.length, categoriesCount: categories.length, paymentsCount: payments.length, expensesCount: expenses.length };
}

async function main() {
  try {
    const result = await exportSeededData();
    console.log('Export completed:', result);
  } catch (err) {
    console.error('Export failed:', err);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

main();
