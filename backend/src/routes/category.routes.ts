import { Router } from "express";
import {
  create,
  list,
  remove,
  update,
} from "../controllers/category.controller";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  validateCategoryBody,
  validateCategoryParams,
} from "../validators/category.validator";

const router = Router();

// Category APIs are protected, so every request must include a valid JWT.
router.use(authMiddleware);

router.post("/", validateCategoryBody, create);
router.get("/", list);
router.put("/:id", validateCategoryParams, validateCategoryBody, update);
router.delete("/:id", validateCategoryParams, remove);

export default router;
