import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  login,
  logout,
  refresh,
  register,
} from "../controllers/authController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";

const router = Router();
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 });

router.post("/register", limiter, asyncHandler(register));
router.post("/login", limiter, asyncHandler(login));
router.post("/refresh", asyncHandler(refresh));
router.post("/logout", asyncHandler(logout));

export default router;
