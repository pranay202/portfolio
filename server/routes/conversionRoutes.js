import express from 'express';
import { isAuthenticated, isAdminUser } from '../middlewares/auth.js';
import { updateConversionRate, getConversionRates } from '../controllers/conversionController.js';

const router = express.Router();

router.post('/update-conversion-rate',isAuthenticated, isAdminUser, updateConversionRate);
router.get('/get-conversion-rate', isAuthenticated, isAdminUser, getConversionRates);

export default router;