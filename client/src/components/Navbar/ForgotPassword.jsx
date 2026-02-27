import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { setShowLoginModalTrue } from "../../slices/userSlice";
import { useDispatch } from "react-redux";
import { toast } from 'react-hot-toast';
import { API_URL } from "../../config/api.config";

// const API_URL = import.meta.env.VITE_API_KEY;

const ForgotPassword = () => {
  const [step, setStep] = useState(1); // 1: Request OTP, 2: Reset Password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSendOtp = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_URL}/api/v1/user/auth/forgot-password`,
        { email }
      );
      toast.success(response.data.message, {
        className: "custom-toast-enter",
      });
      setStep(2); // Move to OTP verification and reset password step
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.", {
        className: "custom-toast-enter",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResetPassword = async () => {
    setLoading(true);
    try {
      const response = await axios.post(
        `${API_URL}/api/v1/user/auth/reset-password`,
        {
          email,
          otp,
          newPassword,
          confirmPassword,
        }
      );
      toast.success(response.data.message, {
        className: "custom-toast-enter",
      });
      dispatch(setShowLoginModalTrue());
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.", {
        className: "custom-toast-enter",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleBackToLogin = () => {
    dispatch(setShowLoginModalTrue());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-[#f9f7f5] flex items-center justify-center pt-30 md:pt-32">
      <div className="w-full max-w-md p-6 bg-white shadow-md rounded-lg">
        <h1 className="heading-font text-2xl font-semibold text-[#232222] text-center mb-6">
          {step === 1 ? "Forgot Password" : "Reset Password"}
        </h1>

        {step === 1 ? (
          <>
            <div className="mb-4">
              <label className="cursive-font block text-[#b87253] font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
              />
            </div>

            <button
              onClick={handleSendOtp}
              disabled={loading}
              className={`heading-font w-full py-2 bg-[#b87253] text-white font-semibold rounded hover:bg-[#ac694c] transition ${
                loading ? "bg-[#EAE3D4] cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Sending OTP..." : "Send OTP"}
            </button>
          </>
        ) : (
          <>
            <div className="mb-4">
              <label className="cursive-font block text-[#b87253] font-medium mb-2">OTP</label>
              <input
                type="number"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]  [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>

            <div className="mb-4">
              <label className="cursive-font block text-[#b87253] font-medium mb-2">
                New Password
              </label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Enter new password"
                className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
              />
            </div>

            <div className="mb-4">
              <label className="cursive-font block text-[#b87253] font-medium mb-2">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
              />
            </div>

            <button
              onClick={handleResetPassword}
              disabled={loading}
              className={`heading-font w-full py-2 bg-[#b87253] text-white font-semibold rounded hover:bg-[#ac694c] transition ${
                loading ? "bg-[#EAE3D4] cursor-not-allowed" : ""
              }`}
            >
              {loading ? "Resetting Password..." : "Reset Password"}
            </button>
          </>
        )}

        <button
          onClick={handleBackToLogin}
          className="heading-font w-full mt-4 py-2 bg-[#EAE3D4] text-[#232222] font-semibold rounded hover:bg-[#b87253] hover:text-white transition"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default ForgotPassword;
