import express from 'express';
import { 
    addDiscountCode, 
    applyDiscountCode, 
    removeDiscountCode,
    checkDiscount,
    getLatestDiscount
} from '../controllers/discountController.js';
import { isAuthenticated, isAdminUser } from '../middlewares/auth.js';
import { fetchCountryAndConversionRate } from '../middlewares/conversion.js';

const router = express.Router();

router.post('/add-discount', isAuthenticated, isAdminUser, addDiscountCode);

router.post('/apply-discount', isAuthenticated, applyDiscountCode);

router.delete('/remove-discount', isAuthenticated, removeDiscountCode);

router.get('/check-discount', fetchCountryAndConversionRate, isAuthenticated, checkDiscount);
router.get('/latest-discount', isAuthenticated, getLatestDiscount);

export default router;
