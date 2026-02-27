import express from 'express';
import { updateCart, getCart } from '../controllers/cartController.js';
import { isAuthenticated } from '../middlewares/auth.js';
import { fetchCountryAndConversionRate } from '../middlewares/conversion.js';

const router = express.Router();

router.post('/update', isAuthenticated, updateCart); // Updates the cart
router.get('/get-cart', isAuthenticated, fetchCountryAndConversionRate ,getCart); // Gets the cart for the authenticated user

export default router;


