import express from 'express';
import { register, login, firebaseAuth, verify, getUsers, getUser, updateUser, verifyOtp, resendOtp, forgotPassword, resetPassword } from '../controllers/userControllers.js';
import { isAuthenticated, isAdminUser } from '../middlewares/auth.js';
import { verifyFirebaseToken } from '../middlewares/verifyFirebaseToken.js';

const router = express.Router();

// auth
router.post('/auth/register', register);
router.post('/auth/login', login);

// auth verification and password reset
router.post('/auth/verify-otp', verifyOtp)
router.post('/auth/resend-otp', resendOtp)
router.post('/auth/forgot-password', forgotPassword)
router.post('/auth/reset-password', resetPassword)

// firebase route
router.route('/auth/firebase').post(verifyFirebaseToken, firebaseAuth);

// user verify in frontend
router.route("/auth/verify").get(isAuthenticated, verify);

// user finding
router.route("/user").get(isAuthenticated, getUser);
router.route("/user/update").put(isAuthenticated, updateUser);

// all users
router.route("/users").get(isAuthenticated, isAdminUser, getUsers);

export default router;