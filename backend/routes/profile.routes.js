import { Router } from "express";
import authMiddleware from "../middlewares/auth.middlewares.js";
import { getProfile } from "../controllers/profile.controllers.js";

const router = Router();

router.get("/profile" , authMiddleware , getProfile);

export default router;