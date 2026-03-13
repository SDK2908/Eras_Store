import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import rateLimiter from "../middleware/rateLimiter.js";

const router = express.Router();

//ratelimiter for only login and register routes
router.post("/login", rateLimiter, loginUser);
router.post("/register", rateLimiter, registerUser);

export default router;