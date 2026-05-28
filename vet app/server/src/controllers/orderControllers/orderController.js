const asyncHandler = require("express-async-handler");
const Order = require("../../models/orderModel/order");

// Get all orders
const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate("user", "name email pic isDoctor")
    .populate("items.product", "product_name image price category");
  
  if (!orders) {
    res.status(404);
    throw new Error("No orders found");
  }
  
  res.status(200).json(orders);
});

// Get single order
const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email pic isDoctor")
    .populate("items.product", "product_name image price category");
  
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  
  res.status(200).json(order);
});

// Create new order
const createOrder = asyncHandler(async (req, res) => {
  const {
    items,
    deliveryAddress,
    subtotal,
    deliveryCost,
    tax,
    totalAmount,
  } = req.body;

  if (!items || !deliveryAddress || !subtotal || !totalAmount) {
    res.status(400);
    throw new Error("Please provide all required fields");
  }

  const order = await Order.create({
    user: req.user._id,
    items,
    deliveryAddress,
    subtotal,
    deliveryCost,
    tax,
    totalAmount,
  });

  if (order) {
    res.status(201).json(order);
  } else {
    res.status(400);
    throw new Error("Invalid order data");
  }
});

// Update order status
const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  
  if (!status) {
    res.status(400);
    throw new Error("Please provide status");
  }

  const order = await Order.findById(req.params.id);
  
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  order.status = status;
  const updatedOrder = await order.save();

  res.status(200).json(updatedOrder);
});

// Delete order
const deleteOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }

  await order.deleteOne();
  
  res.status(200).json({ message: "Order deleted successfully" });
});

module.exports = {
  getAllOrders,
  getOrder,
  createOrder,
  updateOrderStatus,
  deleteOrder,
}; 