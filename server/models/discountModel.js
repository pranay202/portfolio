import mongoose from 'mongoose';

const discountSchema = new mongoose.Schema({
    code: {
        type: String,
        required: true,
        unique: true,
        uppercase: true,
        trim: true,
    },
    discountPercentage: {
        type: Number,
        required: true,
        min: [0, 'Discount must be at least 0'],
        max: [100, 'Discount cannot exceed 100'],
    },
    usageLimit: {
        type: Number,
        default: 1, 
        index: true,
    },
    usedBy: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'UserSns', // Reference to users who used the discount
    }],
    expiresAt: {
        type: Date,
        default: null, 
        index: true,
    },
}, { timestamps: true });

discountSchema.index({ code: 1, expiresAt: 1 });

const Discount = mongoose.model('Discount', discountSchema);

export default Discount;
