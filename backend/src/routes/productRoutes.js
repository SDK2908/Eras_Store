import express from "express";
import { adminOnly } from "../middleware/adminMiddleware.js";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  updateStock,
} from "../controllers/productController.js";

import { protect, authorizeRoles } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);

router.post("/", protect, adminOnly, createProduct);

router.put("/:id", protect, authorizeRoles("seller", "admin"), updateProduct);

router.delete("/:id", protect, authorizeRoles("seller", "admin"), deleteProduct);

// STOCK MANAGEMENT (ADMIN ONLY)
router.put("/:id/stock", protect, authorizeRoles("admin"), updateStock);

export default router;