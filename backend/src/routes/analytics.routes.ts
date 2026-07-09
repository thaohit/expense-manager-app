import { Router } from "express";
import { authMiddleware } from "../middlewares/auth.middleware";
import {
  categoryBreakdown,
  monthlySummary,
  overview,
} from "../controllers/analytics.controller";
import {
  validateAnalyticsOverviewQuery,
  validateAnalyticsPeriodQuery,
} from "../validators/analytics.validator";

const router = Router();

router.use(authMiddleware);

router.get("/monthly", validateAnalyticsPeriodQuery, monthlySummary);
router.get("/category", validateAnalyticsPeriodQuery, categoryBreakdown);
router.get("/overview", validateAnalyticsOverviewQuery, overview);

export default router;
