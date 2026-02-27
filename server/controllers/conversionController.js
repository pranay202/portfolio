import { ConversionRate } from '../models/conversionRateModel.js';

export const updateConversionRate = async (req, res) => {
    const { fromCurrency, toCurrency, rate } = req.body;

    if (!fromCurrency || !toCurrency || !rate) {
        return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    try {
        const conversionRate = await ConversionRate.findOneAndUpdate(
            { fromCurrency, toCurrency },
            { rate, updatedAt: Date.now() },
            { upsert: true, new: true }
        );

        res.status(200).json({ success: true, message: 'Conversion rate updated.', conversionRate });
    } catch (error) {
        console.error('Error updating conversion rate:', error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};


export const getConversionRates = async (req, res) => {
    try {
        const rates = await ConversionRate.find();
        res.status(200).json({ success: true, rates });
    } catch (error) {
        console.error('Error fetching conversion rates:', error);
        res.status(500).json({ success: false, message: 'Internal server error.' });
    }
};
