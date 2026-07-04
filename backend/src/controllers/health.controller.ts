import { Request, Response } from "express";
import { successResponse } from "../utils/response";

export const getHealth = (
  req: Request,
  res: Response
) => {
  return res.json(
    successResponse({
      status: "OK",
      timestamp: new Date(),
    })
  );
};