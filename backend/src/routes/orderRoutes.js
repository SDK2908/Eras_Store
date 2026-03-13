import express from "express";
import { createOrder, getMyOrders, getAllOrders, updateOrderStatus, payOrder } from "../controllers/orderController.js";
import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", protect, createOrder);
router.get("/myorders", protect, getMyOrders);
router.get("/", protect, authorizeRoles("admin"), getAllOrders);
router.put("/:id", protect, authorizeRoles("admin"), updateOrderStatus);
router.put("/:id/pay", protect, payOrder);

export default router;