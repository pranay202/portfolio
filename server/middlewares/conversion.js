import { ConversionRate } from '../models/conversionRateModel.js';
import axios from 'axios';

export const fetchCountryAndConversionRate = async (req, res, next) => {
    try {
        const clientIP = req.headers['x-forwarded-for'] || '156.244.43.255';

        const ipInfoURL = `https://ipinfo.io/${clientIP}?token=6e2f5a1e867b87`;

        const { data } = await axios.get(ipInfoURL);
        // const country = 'QA';
        const country = data.country || 'US';
        let conversionRate = 1; // Default to QAR (no conversion)
        let currency = 'QAR';

        // Fetch conversion rates from the database
        if (country === 'IN') {
            const rateRecord = await ConversionRate.findOne({ fromCurrency: 'QAR', toCurrency: 'INR' });
            conversionRate = rateRecord ? rateRecord.rate : 1;
            currency = 'INR';
        } else if (country !== 'QA') {
            const rateRecord = await ConversionRate.findOne({ fromCurrency: 'QAR', toCurrency: 'USD' });
            conversionRate = rateRecord ? rateRecord.rate : 1;
            currency = 'USD';
        }

        // Attach conversion details to request object
        req.conversionRate = conversionRate;
        req.currency = currency;

        next();
    } catch (err) {
        console.error('Error fetching IP details:', err);
        res.status(500).json({ success: false, message: 'Error determining location' });
    }
};
