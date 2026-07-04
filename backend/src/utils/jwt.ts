import jwt, { JwtPayload } from "jsonwebtoken";
import { ApiError } from "./ApiError";

const JWT_SECRET = process.env.JWT_SECRET || "fallback_secret";

export type JwtTokenPayload = JwtPayload & {
  userId: number;
};

export const generateToken = (userId: number): string => {
  // Token chỉ chứa userId để middleware có thể xác thực request về sau.
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
};

export const verifyToken = (token: string): JwtTokenPayload => {
  const decoded = jwt.verify(token, JWT_SECRET);

  if (typeof decoded === "string" || typeof decoded.userId !== "number") {
    throw new ApiError(401, "INVALID_TOKEN", "Invalid token");
  }

  return decoded as JwtTokenPayload;
};
