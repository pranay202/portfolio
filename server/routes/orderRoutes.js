import express from "express";
import {
  createOrder,
  getOrdersByUser,
  getOrdersByUserById,
  deleteOrder,
  getAllOrdersAndUpdateStatus,
  updateOrderStatusAdmin,
  getOrderAdminById,
  cancelOrder,
  requestReturn, // User requests return
  updateReturnStatus, // Admin updates return status
  processRefund, // Admin processes refund
  getUserReturnOrders,
  getAllReturnOrders,
  cancelledRefundOrder,
} from "../controllers/orderController.js";
import { isAuthenticated, isAdminUser } from "../middlewares/auth.js";
import { fetchCountryAndConversionRate } from "../middlewares/conversion.js";

const router = express.Router();

// User Routes
router.post(
  "/create-order/:addressId/:cartId",
  isAuthenticated,
  fetchCountryAndConversionRate,
  createOrder,
);
router.get("/user-order", isAuthenticated, getOrdersByUser);
router.get("/user-order/:orderId", isAuthenticated, getOrdersByUserById);
router.delete("/delete-order/:orderId", deleteOrder);
router.put("/update-order/:orderId", isAuthenticated, cancelOrder);

// Admin Routes
router.get(
  "/admin/orders",
  isAuthenticated,
  isAdminUser,
  getAllOrdersAndUpdateStatus,
); // Get all orders (admin only)
router.get(
  "/admin/order/:orderId",
  isAuthenticated,
  isAdminUser,
  getOrderAdminById,
); // Admin Route to get a specific order by ID
router.put(
  "/admin/update-order/:orderId",
  isAuthenticated,
  isAdminUser,
  updateOrderStatusAdmin,
); // Update order status (admin only)

//  User requests return
router.post(
  "/user-order/request-return/:orderId",
  isAuthenticated,
  requestReturn,
);

// Admin approves/rejects return requests
router.put(
  "/admin/returns/:orderId",
  isAuthenticated,
  isAdminUser,
  updateReturnStatus,
);

// Admin processes refunds
router.put(
  "/admin/refunds/:orderId",
  isAuthenticated,
  isAdminUser,
  processRefund,
);

// User: Fetch all return orders
router.get("/user-order/returns", isAuthenticated, getUserReturnOrders);

// Admin: Fetch all return orders
router.get("/admin/returns", isAuthenticated, isAdminUser, getAllReturnOrders);

// Admin: refund status change of cancelled order
router.put(
  "/admin/cancelled-order/refund/:orderId",
  isAuthenticated,
  isAdminUser,
  cancelledRefundOrder,
);

export default router;
