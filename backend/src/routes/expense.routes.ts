import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  create,
  list,
  remove,
  update,
} from "../controllers/expense.controller";
import {
  validateExpenseBody,
  validateExpenseParams,
  validateExpenseQuery,
} from "../validators/expense.validator";

const router = Router();

router.use(authMiddleware);

router.post("/", validateExpenseBody, create);
router.get("/", validateExpenseQuery, list);
router.put("/:id", validateExpenseParams, validateExpenseBody, update);
router.delete("/:id", validateExpenseParams, remove);

export default router;
