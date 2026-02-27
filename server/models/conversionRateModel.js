import mongoose from 'mongoose';

const conversionRateSchema = new mongoose.Schema({
    fromCurrency: { type: String, required: true }, // e.g., "QAR"
    toCurrency: { type: String, required: true },   // e.g., "INR"
    rate: { type: Number, required: true },         // e.g., 22.0
    updatedAt: { type: Date, default: Date.now },
});

export const ConversionRate = mongoose.model('ConversionRate', conversionRateSchema);
