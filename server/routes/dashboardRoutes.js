import express from 'express';
import { isAuthenticated, isAdminUser } from '../middlewares/auth.js'; // Assuming middleware is stored in 'middlewares/authMiddleware.js'
import { getDashboardData, getGrowthData } from '../controllers/dashboardController.js'; // Controller that handles dashboard data

const router = express.Router();

// Route to fetch dashboard data, accessible only to admins
router.get('/dashboard', isAuthenticated, isAdminUser, getDashboardData);

router.get('/growth', isAuthenticated, isAdminUser, getGrowthData);

export default router;
