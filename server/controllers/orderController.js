import mongoose from "mongoose";
import Order from "../models/orderModel.js"; // Import the Order model
import User from "../models/userModel.js";
import Cart from "../models/cartModel.js"; // Import the Cart model
import Address from "../models/addressModel.js"; // Import the Address model
import Razorpay from "../config/razorpay.js";
import crypto from "crypto";
import Discount from "../models/discountModel.js";
import Product from "../models/productModel.js";
import {
    sendOrderCancellationEmail,
    sendOrderConfirmationEmail,
    sendOrderStatusUpdateEmail,
    sendReturnRequestEmailToAdmin,
    sendReturnStatusEmailToUser,
    sendRefundStatusEmailToUser,
} from "../Services/orderEmailService.js";

// Middleware for validating ObjectId
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

// Create an order
export const createOrder = async (req, res) => {
    try {
        const userId = req.user._id;
        const {
            paymentMethod,
            razorpayPaymentId,
            razorpayOrderId,
            razorpaySignature,
        } = req.body;
        const { cartId, addressId } = req.params;

        // Conversion rates from middleware
        const conversionRate = req.conversionRate;
        const currency = req.currency;

        // Validate IDs
        if (!isValidObjectId(cartId) || !isValidObjectId(addressId)) {
            return res.status(400).json({ error: "Invalid cart or address ID" });
        }

        // Fetch cart and address
        const cart = await Cart.findById(cartId).populate("items.productId");
        if (!cart || cart.items.length === 0) {
            return res.status(404).json({ error: "Cart not found or is empty" });
        }

        const address = await Address.findById(addressId);
        if (!address) {
            return res.status(404).json({ error: "Address not found" });
        }

        // Calculate total amount and apply conversion
        let totalAmount = cart.totalCartPrice * conversionRate;
        let totalAmountAfterDiscount;

        if (totalAmount > 500) {
            totalAmountAfterDiscount = 0;
        } else {
            totalAmountAfterDiscount = 10;
        }

        let AmountAfterDelivery = totalAmount + totalAmountAfterDiscount;

        let discount = null;

        // Check if a discount is applied
        if (cart.discountApplied && cart.discountApplied.code) {
            const { code, discountPercentage, discountAmount } = cart.discountApplied;

            // Ensure the discount hasn't been used already by this user
            const existingOrderWithDiscount = await Order.findOne({
                userId,
                "discount.code": code,
            });

            if (existingOrderWithDiscount) {
                console.error("Discount code already used by the user:", {
                    userId,
                    code,
                    existingOrderWithDiscount,
                });
                return res
                    .status(400)
                    .json({ error: "You have already used this discount code." });
            }

            // Store discount details after applying conversion
            discount = {
                code,
                discountPercentage,
                discountAmount: (discountAmount * conversionRate).toFixed(2), // Convert discount amount
            };
        } else {
            console.log("done");
        }

        // Create Razorpay order if not already created
        let razorpayOrder;
        if (!razorpayOrderId) {
            razorpayOrder = await Razorpay.orders.create({
                amount: Math.round(AmountAfterDelivery * 100), // Convert to smallest unit for Razorpay (e.g., paisa for INR)
                currency,
                receipt: `order_${Date.now()}`,
                payment_capture: 1,
            });

            if (!razorpayOrder) {
                return res
                    .status(500)
                    .json({ error: "Failed to create Razorpay order" });
            }

            // Return the Razorpay order to the client for payment initiation
            return res.status(201).json({
                message:
                    "Razorpay order created successfully. Please proceed with the payment.",
                razorpayOrder,
            });
        }

        // Step 1: Verify the payment status
        const paymentDetails = await Razorpay.payments.fetch(razorpayPaymentId);

        if (
            !paymentDetails ||
            paymentDetails.status !== "captured" ||
            paymentDetails.order_id !== razorpayOrderId
        ) {
            return res.status(400).json({ error: "Payment verification failed" });
        }

        // Step 2: Verify the Razorpay payment signature to ensure authenticity
        const generatedSignature = crypto
            .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
            .update(`${razorpayOrderId}|${razorpayPaymentId}`)
            .digest("hex");

        if (generatedSignature !== razorpaySignature) {
            return res
                .status(400)
                .json({ error: "Payment verification failed. Invalid signature." });
        }

        // Step 3: If payment is verified, proceed with order creation
        const newOrder = new Order({
            userId,
            cart: cartId,
            address: addressId,
            items: cart.items.map((item) => ({
                productId: item.productId._id,
                title: item.productId.title,
                image: item.productId.img1,
                quantity: item.quantity,
                price: (item.productId.sellingPrice * conversionRate).toFixed(2), // Convert item price
                totalPrice: (item.totalPrice * conversionRate).toFixed(2), // Convert total price
                size: item.size,
                purity: item.purity,
                weight: item.weight,
            })),
            totalAmount: totalAmount.toFixed(2), // Convert total amount
            discount,
            isPaymentDone: true,
            orderStatus: "confirmed",
            paymentMethod,
            delivery: totalAmountAfterDiscount,
            totalAmountAfterDelivery: AmountAfterDelivery,
            paymentId: razorpayPaymentId,
            currency, // Add currency field for reference
        });

        const savedOrder = await newOrder.save();

        for (const item of cart.items) {
            const product = await Product.findById(item.productId._id);

            if (!product) {
                console.error(`Product with ID ${item.productId._id} not found.`);
                continue;
            }

            if (product.stock < item.quantity) {
                return res.status(400).json({
                    error: `Insufficient stock for product: ${product.title}. Available: ${product.stock}, Required: ${item.quantity}`,
                });
            }

            // Deduct the stock
            product.stock -= item.quantity;
            await product.save();
        }

        await sendOrderConfirmationEmail(req.user.email, savedOrder);

        // Clear the cart and applied discount after order creation
        cart.items = [];
        cart.totalCartPrice = 0;
        cart.discountApplied = null;
        await cart.save();

        // Mark the discount code as used
        if (discount) {
            const discountRecord = await Discount.findOne({ code: discount.code });
            if (discountRecord) {
                discountRecord.usedBy.push(userId);
                await discountRecord.save();
            }
        }

        res.status(201).json({
            message: "Order created successfully after payment verification",
            order: savedOrder,
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Get orders for a specific user
export const getOrdersByUser = async (req, res) => {
    try {
        const userId = req.user._id;

        const orders = await Order.find({ userId })
            .populate("userId")
            .populate("address");

        res.status(200).json({ orders });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
        console.log(error.message);
    }
};

export const getOrdersByUserById = async (req, res) => {
    try {
        const userId = req.user._id; // Assume the user ID comes from authentication middleware.
        const orderId = req.params.orderId; // Retrieve the order ID from route parameters if provided.

        let query = { userId };

        // If orderId is provided, refine the query to fetch that specific order.
        if (orderId) {
            query._id = orderId;
        }

        // Fetch the orders, optionally filtering by orderId.
        const orders = await Order.find(query)
            .populate("userId") // Populate user details
            .populate("address"); // Populate address details

        if (!orders.length) {
            return res
                .status(404)
                .json({ message: "No orders found for the specified criteria." });
        }

        res.status(200).json({ orders });
    } catch (error) {
        console.error(error);
        res
            .status(500)
            .json({ error: "Internal server error", details: error.message });
    }
};

// Delete an order
export const deleteOrder = async (req, res) => {
    try {
        const { orderId } = req.params;

        if (!isValidObjectId(orderId)) {
            return res.status(400).json({ error: "Invalid order ID" });
        }

        const deletedOrder = await Order.findByIdAndDelete(orderId);
        if (!deletedOrder) {
            return res.status(404).json({ error: "Order not found" });
        }

        res
            .status(200)
            .json({ message: "Order deleted successfully", order: deletedOrder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Get all orders for admin with status update functionalitys
export const getAllOrdersAndUpdateStatus = async (req, res) => {
    try {
        // Fetch all orders
        const orders = await Order.find({}).populate("userId").populate("address"); 

        res.status(200).json({ orders });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Fetch a specific order by ID
export const getOrderAdminById = async (req, res) => {
    try {
        const { orderId } = req.params;

        // Validate the orderId
        if (!isValidObjectId(orderId)) {
            return res.status(400).json({ error: "Invalid order ID" });
        }

        // Fetch the order
        const order = await Order.findById(orderId)
            .populate("userId")
            .populate("address");

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        res.status(200).json({ order });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// Update order status and delivery status as an admin
export const updateOrderStatusAdmin = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { orderStatus, deliveryStatus, estimatedDeliveryDate } = req.body;

        if (!isValidObjectId(orderId)) {
            return res.status(400).json({ error: "Invalid order ID" });
        }

        // Find the order to update
        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        // Get user email from userId
        const user = await User.findById(order.userId);
        if (!user || !user.email) {
            return res.status(400).json({ error: "User email not found" });
        }

        // Update fields
        if (orderStatus) order.orderStatus = orderStatus;
        if (deliveryStatus) {
            order.deliveryStatus = deliveryStatus;

            // Auto-update orderStatus based on deliveryStatus
            if (deliveryStatus === "out for delivery") {
                order.orderStatus = "out for delivery";
            } else if (deliveryStatus === "delivered") {
                order.orderStatus = "delivered";
            }
        }

        if (estimatedDeliveryDate) {
            const parsedDate = new Date(estimatedDeliveryDate);
            if (isNaN(parsedDate.getTime())) {
                return res
                    .status(400)
                    .json({ error: "Invalid date format for estimatedDeliveryDate." });
            }
            order.estimatedDeliveryDate = parsedDate;
        }

        // Save changes
        const updatedOrder = await order.save();

        // Send order update email
        await sendOrderStatusUpdateEmail(user.email, updatedOrder);

        res
            .status(200)
            .json({ message: "Order updated successfully", order: updatedOrder });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const cancelOrder = async (req, res) => {
    try {
        const userId = req.user._id; // Get user ID from authentication middleware
        const { orderId } = req.params;

        if (!isValidObjectId(orderId)) {
            return res.status(400).json({ error: "Invalid order ID" });
        }

        // Fetch the order
        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        // Ensure the order belongs to the requesting user
        if (order.userId.toString() !== userId.toString()) {
            return res
                .status(403)
                .json({ error: "Unauthorized: You can only cancel your own orders" });
        }

        // Check if the order is already canceled
        if (order.orderStatus === "cancelled") {
            return res.status(400).json({ error: "Order has already been canceled" });
        }

        // Allow cancellation only if the order is in 'pending' or 'confirmed' state
        if (!["pending", "confirmed"].includes(order.orderStatus)) {
            return res
                .status(400)
                .json({ error: "Order cannot be canceled at this stage" });
        }

        // Update the order status to 'cancelled'
        order.orderStatus = "cancelled";
        order.deliveryStatus = "cancelled";
        order.refundStatus = "pending"; // Refund process will start

        await order.save();

        await sendOrderCancellationEmail(req.user.email, order);

        res.status(200).json({ message: "Order canceled successfully", order });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// return request by user
export const requestReturn = async (req, res) => {
    try {
        const userId = req.user._id;
        const { orderId } = req.params;
        const { returnReason } = req.body;

        if (!isValidObjectId(orderId)) {
            return res.status(400).json({ error: "Invalid order ID" });
        }

        if (!returnReason || returnReason.trim() === "") {
            return res.status(400).json({ error: "Return reason is required" });
        }

        const order = await Order.findById(orderId);
        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        if (order.userId.toString() !== userId.toString()) {
            return res
                .status(403)
                .json({ error: "Unauthorized: This is not your order" });
        }

        if (order.orderStatus !== "delivered") {
            return res
                .status(400)
                .json({ error: "Order must be delivered to request a return" });
        }

        const deliveredDate = new Date(order.updatedAt);
        const currentDate = new Date();
        const timeDiff = currentDate - deliveredDate;
        const daysSinceDelivery = timeDiff / (1000 * 60 * 60 * 24);

        if (daysSinceDelivery > 7) {
            return res
                .status(400)
                .json({ error: "Return request period (7 days) has expired" });
        }

        if (order.returnStatus && order.returnStatus !== "none") {
            return res
                .status(400)
                .json({
                    error: "Return request has already been submitted or processed",
                });
        }

        order.returnReason = returnReason;
        order.returnRequestedAt = new Date();
        order.returnStatus = "pending";

        await order.save();

        // Fetch user details
        const user = await User.findById(userId);
        if (user) {
            await sendReturnRequestEmailToAdmin(user, order);
        }

        res.status(200).json({
            message: "Return request submitted successfully",
            order: {
                id: order._id,
                orderStatus: order.orderStatus,
                returnStatus: order.returnStatus,
                returnRequestedAt: order.returnRequestedAt,
                returnReason: order.returnReason,
            },
        });
    } catch (error) {
        console.error("Error processing return request:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// update return status for user by admin
export const updateReturnStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { returnStatus } = req.body; // 'approved' or 'rejected'

        if (!isValidObjectId(orderId)) {
            return res.status(400).json({ error: "Invalid order ID" });
        }

        if (!["approved", "rejected"].includes(returnStatus)) {
            return res.status(400).json({ error: "Invalid return status" });
        }

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        if (order.returnStatus !== "pending") {
            return res
                .status(400)
                .json({ error: "Return request is not pending or already processed" });
        }

        // Update return status
        order.returnStatus = returnStatus;

        if (returnStatus === "approved") {
            order.orderStatus = "returned";
            order.deliveryStatus = "returned";
            order.refundStatus = "pending"; // Refund process will start
            order.refundAmount = order.totalAmountAfterDelivery; // Full refund by default
        }

        await order.save();

        // Fetch user details
        const user = await User.findById(order.userId);
        if (user) {
            await sendReturnStatusEmailToUser(user, order);
        }

        res
            .status(200)
            .json({ message: `Return request ${returnStatus} successfully`, order });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// process refund by admin
export const processRefund = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { refundStatus } = req.body; // 'processed' or 'failed'

        if (!isValidObjectId(orderId)) {
            return res.status(400).json({ error: "Invalid order ID" });
        }

        if (!["processed", "failed"].includes(refundStatus)) {
            return res.status(400).json({ error: "Invalid refund status" });
        }

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        if (order.returnStatus !== "approved") {
            return res.status(400).json({ error: "Order return is not approved" });
        }

        if (order.refundStatus && order.refundStatus !== "pending") {
            return res
                .status(400)
                .json({ error: "Refund is already processed or failed" });
        }

        // Update refund status
        order.refundStatus = refundStatus;

        await order.save();

        // Fetch user details
        const user = await User.findById(order.userId);
        if (user) {
            await sendRefundStatusEmailToUser(user, order);
        }

        res
            .status(200)
            .json({ message: `Refund ${refundStatus} successfully`, order });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal server error" });
    }
};

export const cancelledRefundOrder = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { refundStatus } = req.body; // 'processed' or 'failed'

        if (!isValidObjectId(orderId)) {
            return res.status(400).json({ error: "Invalid order ID" });
        }

        if (!["processed", "failed"].includes(refundStatus)) {
            return res.status(400).json({ error: "Invalid refund status" });
        }

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ error: "Order not found" });
        }

        if (order.refundStatus && order.refundStatus !== "pending") {
            return res
                .status(400)
                .json({ error: "Refund is already processed or failed" });
        }

        // Update refund status
        order.refundStatus = refundStatus;
        await order.save();

        // Fetch user details
        const user = await User.findById(order.userId);
        if (user) {
            await sendRefundStatusEmailToUser(user, order);
        }

        return res.status(200).json({
            message: `Refund ${refundStatus} successfully`,
            order,
        });
    } catch (error) {
        console.error("Error processing refund:", error); // ✅ Fix: Log the error
        res.status(500).json({ error: "Internal server error" });
    }
};


// get all order of return of user

export const getUserReturnOrders = async (req, res) => {
    try {
        const userId = req.user._id;

        const returnOrders = await Order.find({
            userId,
            returnStatus: { $in: ["pending", "approved", "rejected"] }, // Fetch only orders with return requestss
        }).sort({ returnRequestedAt: -1 });

        if (returnOrders.length === 0) {
            return res.status(404).json({ message: "No return orders found" });
        }

        res.status(200).json({ returnOrders });
    } catch (error) {
        console.error("Error fetching return orders:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};

// get all return order of admin
export const getAllReturnOrders = async (req, res) => {
    try {
        const returnOrders = await Order.find({
            returnStatus: { $in: ["pending", "approved", "rejected"] },
        })
            .populate("userId", "name email") // Fetch user details
            .sort({ returnRequestedAt: -1 });

        if (returnOrders.length === 0) {
            return res.status(404).json({ message: "No return orders found" });
        }

        res.status(200).json({ returnOrders });
    } catch (error) {
        console.error("Error fetching all return orders:", error);
        res.status(500).json({ error: "Internal server error" });
    }
};
