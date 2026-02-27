import mongoose from 'mongoose';

const { Schema } = mongoose;

const orderSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserSns', // Reference to the User schema
        required: true,
        index: true, // Indexed for faster user-specific queries
    },
    cart: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'CartSns', // Reference to the Cart schema
        required: true,
    },
    address: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'AddressSns', // Reference to the Address schema
        required: true,
    },
    items: [{
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'ProductSns',
            required: true,
        },
        title: {
            type: String,
            required: true, // Product name at the time of order
        },
        description: {
            type: String, // Optional product description
        },
        price: {
            type: Number,
            required: true, // Price per unit at the time of order
        },
        quantity: {
            type: Number,
            required: true,
        },
        image: {
            type: String,
            required: true,
        },
        totalPrice: {
            type: Number,
            required: true, // price * quantity
        },
        weight: {
            type: String,
            default: 'None',
        },
        size: {
            type: String,
            default: 'None',
        },
        purity: {
            type: String,
            default: 'None',
        },
    }],
    totalAmount: {
        type: Number,
        required: true, // The total cost of the order, aggregated from items
    },
    totalAmountAfterDelivery: {
        type: Number,
    },
    discount: {
        code: {
            type: String, // Discount code applied
            required: false,
        },
        discountPercentage: {
            type: Number, // Discount percentage
            required: false,
        },
        discountAmount: {
            type: Number, // Total amount discounted
            required: false,
        },
    },
    isPaymentDone: {
        type: Boolean,
        default: false, // Indicates if the payment is completed
    },
    paymentMethod: {
        type: String,
        enum: ['credit card', 'debit card', 'UPI', 'net banking', 'cash on delivery', 'razorpay'],
        required: true, // Specify the payment method
    },
    orderStatus: {
        type: String,
        enum: ['pending', 'confirmed', 'out for delivery', 'delivered', 'cancelled', 'returned'],
        default: 'pending',
        index: true,
    },
    deliveryStatus: {
        type: String,
        enum: ['processing', 'out for delivery', 'delivered', 'cancelled', 'returned'],
        default: 'processing',
        index: true,
    },
    paymentId: {
        type: String,
        required: true,
        default: 'None',
    },
    estimatedDeliveryDate: {
        type: Date,
    },
    placedAt: {
        type: Date,
        default: Date.now,
    },

    // ✅ New Fields for Return & Refund
    returnReason: { type: String }, // Store reason for return
    returnRequestedAt: { type: Date }, // Timestamp when return was requested
    returnStatus: {
        type: String,
        enum: ['pending', 'approved', 'rejected', 'completed'],
        default: null, // No return by default
        index: true,
    },
    refundStatus: {
        type: String,
        enum: ['pending', 'processed', 'failed'],
        default: null,
    },
    refundAmount: { type: Number }, // Amount to be refunded (if applicable)
}, { timestamps: true });

orderSchema.index({ userId: 1, orderStatus: 1 });
orderSchema.index({ orderStatus: 1, placedAt: -1 });
orderSchema.index({ deliveryStatus: 1 });
orderSchema.index({ placedAt: 1 });
orderSchema.index({ returnStatus: 1 }); // Faster return queries

const Order = mongoose.models.OrderSns || mongoose.model('OrderSns', orderSchema);

export default Order;