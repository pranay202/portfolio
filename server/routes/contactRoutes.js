import express from 'express';
import {
    createContact,
    getAllContacts,
    getContactById,
    deleteContact,
} from '../controllers/contactController.js';
import { isAdminUser, isAuthenticated } from '../middlewares/auth.js';

const router = express.Router();

router.post('/create-contact', createContact);
router.get('/get-contact-admin', isAuthenticated, isAdminUser, getAllContacts);
router.get('/get-contact-admin-by-id/:id', isAuthenticated, isAdminUser, getContactById);
router.delete('/delete-contact-admin/:id', isAuthenticated, isAdminUser, deleteContact);

export default router;