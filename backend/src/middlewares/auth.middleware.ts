import { NextFunction, Request, Response } from "express";
import prisma from "../config/prisma";
import { ApiError } from "../utils/ApiError";
import { verifyToken } from "../utils/jwt";

export const authMiddleware = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader?.startsWith("Bearer ")) {
      throw new ApiError(401, "UNAUTHORIZED", "Authorization token is required");
    }

    // Tách token từ header dạng: Authorization: Bearer <token>.
    const token = authHeader.slice("Bearer ".length);
    const payload = verifyToken(token);

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    if (!user) {
      throw new ApiError(401, "UNAUTHORIZED", "User not found");
    }

    // Gắn safe user vào request để controller phía sau sử dụng.
    req.authUser = user;
    next();
  } catch (error) {
    next(error);
  }
};
