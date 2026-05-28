const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  getAllOrders,
  getOrder,
  createOrder,
  updateOrderStatus,
  deleteOrder,
} = require("../controllers/orderControllers/orderController");

// Get all orders (admin only)
router.get("/", protect, getAllOrders);

// Get single order
router.get("/:id", protect, getOrder);

// Create new order
router.post("/", protect, createOrder);

// Update order status
router.put("/:id", protect, updateOrderStatus);

// Delete order
router.delete("/:id", protect, deleteOrder);

module.exports = router; 