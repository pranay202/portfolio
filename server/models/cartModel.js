import mongoose from 'mongoose';

const { Schema } = mongoose;

const cartItemSchema = new Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'ProductSns', 
        required: true,
        index: true, 
    },
    quantity: {
        type: Number,
        required: true,
        min: [1, 'Quantity cannot be less than 1'],
    },
    price: {
        type: Number,
        required: true, 
    },
    totalPrice: {
        type: Number,
        required: true, 
    },
    size: {
        type: String,
        default: 'NA', 
    },
    purity: {
        type: String,
        default: 'NA', 
    },
    weight: {
        type: String,
        default: 'NA',
    },
    addedAt: {
        type: Date,
        default: Date.now, 
    }
}, { _id: false }); 

// Cart Schema
const cartSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserSns',
        required: true,
        index: true, 
    },
    items: {
        type: [cartItemSchema],
        default: [],
    },
    totalCartPrice: {
        type: Number,
        required: true,
        default: 0,
    },
    cartStatus: {
        type: String,
        enum: ['active', 'abandoned', 'checkedOut'],
        default: 'active',
        index: true,
    },
    discountApplied: {
        code: {
            type: String,
            default: null,
        },
        discountPercentage: {
            type: Number,
            default: 0,
        },
        discountAmount: {
            type: Number,
            default: 0,
        },
    },
    updatedAt: {
        type: Date,
        default: Date.now,
        index: true, 
    },
}, { timestamps: true });

cartSchema.index({ userId: 1, cartStatus: 1 }); 

cartSchema.index({ updatedAt: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 }); 

cartSchema.pre('save', function (next) {
    let calculatedTotal = this.items.reduce((total, item) => total + item.totalPrice, 0);

    if (this.discountApplied && this.discountApplied.discountPercentage > 0) {
        const discountAmount = (calculatedTotal * this.discountApplied.discountPercentage) / 100;
        calculatedTotal -= discountAmount;
        this.discountApplied.discountAmount = discountAmount;
    }

    this.totalCartPrice = calculatedTotal;
    next();
});

const Cart = mongoose.models.CartSns || mongoose.model('CartSns', cartSchema);

export default Cart;
// 