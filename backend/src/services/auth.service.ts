import bcrypt from "bcrypt";
import prisma from "../config/prisma";
import { AuthResult, AuthUser } from "../types/auth";
import { ApiError } from "../utils/ApiError";
import { generateToken } from "../utils/jwt";
import { LoginInput, RegisterInput } from "../validators/auth.validator";

const SALT_ROUNDS = 10;

export const registerUser = async (
  data: RegisterInput,
): Promise<AuthResult> => {
  const { name, email, password } = data;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new ApiError(409, "EMAIL_ALREADY_EXISTS", "Email already exists");
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      authProvider: "local",
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  const token = generateToken(user.id);

  return {
    user,
    token,
  };
};

export const loginUser = async (
  data: LoginInput,
): Promise<AuthResult> => {
  const { email, password } = data;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user || !user.passwordHash) {
    throw new ApiError(401, "INVALID_CREDENTIALS", "Invalid credentials");
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordValid) {
    throw new ApiError(401, "INVALID_CREDENTIALS", "Invalid credentials");
  }

  const token = generateToken(user.id);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
    token,
  };
};

export const getCurrentUser = async (userId: number): Promise<AuthUser> => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  if (!user) {
    throw new ApiError(404, "USER_NOT_FOUND", "User not found");
  }

  return user;
};
