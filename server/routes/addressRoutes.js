import express from 'express';
import { addAddress, updateAddress, getAddresses, deleteAddress } from '../controllers/addressController.js';
import { isAuthenticated } from '../middlewares/auth.js';

const router = express.Router();

// Route to add a new address
router.post('/add-address', isAuthenticated, addAddress);

// Route to update an existing address
router.put('/update-address/:id', isAuthenticated, updateAddress);

// Route to get all addresses for the authenticated user
router.get('/get-addresses', isAuthenticated, getAddresses);

// Route to delete an address
router.delete('/delete-address/:id', isAuthenticated, deleteAddress);

export default router;
