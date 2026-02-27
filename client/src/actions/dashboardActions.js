import axios from "axios";
import { toast } from 'react-hot-toast';
import { getGrowthRequest, getGrowthSuccess, getGrowthFail, getDashboardRequest, getDashboardSuccess, getDashboardFail, addDiscountRequest, addDiscountSuccess, addDiscountFail, updateRefundStatusRequest, updateRefundStatusSuccess, updateRefundStatusFail } from "../slices/dashboardSlice";
import { API_URL } from "../config/api.config";

// const API_URL = import.meta.env.VITE_API_KEY;

export const getGrowthData = () => async (dispatch) => {
    try {
        dispatch(getGrowthRequest());

        const config = {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        };

        const { data } = await axios.get(`${API_URL}/api/v8/dash/growth`, config);
        //console.log("Fetched Growth Data:", data); // Debug log
        dispatch(getGrowthSuccess(data));
    } catch (err) {
        const errorMessage = err.response?.data?.message || "Something went wrong";
        dispatch(getGrowthFail(errorMessage));
        console.error("Error fetching growth data:", errorMessage);
        toast.error(errorMessage, { className: "custom-toast-enter" });
    }
};

export const getDashboardData = () => async (dispatch) => {
    try {
        dispatch(getDashboardRequest());

        const config = {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        };

        const { data } = await axios.get(`${API_URL}/api/v8/dash/dashboard`, config);

        dispatch(getDashboardSuccess(data));
    } catch (err) {
        const errorMessage = err.response?.data?.message || "Something went wrong";
        dispatch(getDashboardFail(errorMessage));
        toast.error(errorMessage, { className: "custom-toast-enter" });
    }
};

export const addDiscountCode = (couponData) => async (dispatch) => {
    try {
        dispatch(addDiscountRequest());

        const config = {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
        };

        const { data } = await axios.post(
            `${API_URL}/api/v7/discount/add-discount`,
            couponData,
            config
        );

        dispatch(addDiscountSuccess(data));
        toast.success("Discount code added successfully!");
    } catch (err) {
        const errorMessage = err.response?.data?.message || "Something went wrong";
        dispatch(addDiscountFail(errorMessage));
        console.error("Error adding discount code:", errorMessage);
        toast.error(errorMessage, { className: "custom-toast-enter" });
    }
};

export const updateCancelledRefundStatus = (orderId, refundStatus) => async (dispatch) => {
    try {
        dispatch(updateRefundStatusRequest());

        const config = {
            headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
        };

        const { data } = await axios.put(
            `${API_URL}/api/v6/order/admin/cancelled-order/refund/${orderId}`,
            { refundStatus },
            config
        );

        dispatch(updateRefundStatusSuccess(data.order));
        toast.success('Refund status updated successfully!', {
            className: 'custom-toast-enter',
        });
    } catch (err) {
        console.error("Update Refund Status Error:", err);
        const errorMessage = err.response?.data?.message || "Failed to update refund status. Please try again.";
        dispatch(updateRefundStatusFail(errorMessage));
        toast.error(errorMessage, {
            className: 'custom-toast-enter',
        });
    }
};
