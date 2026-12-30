import { Router } from "express";
import {
  getCurrentUser,
  getUsers,
} from "../controllers/userController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();

router.get("/me", requireAuth, asyncHandler(getCurrentUser));
router.get("/users", requireAuth, asyncHandler(getUsers));

export default router;
