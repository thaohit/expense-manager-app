/**
 * @file payment.routes.ts
 * @description Định nghĩa route cho Payment Method, bảo vệ toàn bộ bằng authMiddleware
 * (theo đúng pattern của category.routes.ts).
 * @module routes/payment.routes
 */
import { Router } from "express";
import {
  create,
  list,
  remove,
  update,
} from "../controllers/payment.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  validatePaymentBody,
  validatePaymentParams,
} from "../validators/payment.validator";

const router = Router();

// Toàn bộ API payment yêu cầu JWT hợp lệ
router.use(authMiddleware);

router.post("/", validatePaymentBody, create);
router.get("/", list);
router.put("/:id", validatePaymentParams, validatePaymentBody, update);
router.delete("/:id", validatePaymentParams, remove);

export default router;