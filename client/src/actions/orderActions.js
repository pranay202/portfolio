import axios from 'axios';
import {
  fetchUserOrdersRequest,
  fetchUserOrdersSuccess,
  fetchUserOrdersFail,
  deleteOrderRequest,
  deleteOrderSuccess,
  deleteOrderFail,
  fetchAllOrdersRequest,
  fetchAllOrdersSuccess,
  fetchAllOrdersFail,
  fetchOrderAdminByIdRequest,
  fetchOrderAdminByIdSuccess,
  fetchOrderAdminByIdFail,
  updateOrderStatusRequest,
  updateOrderStatusSuccess,
  updateOrderStatusFail,
  fetchOrderByIdRequest,
  fetchOrderByIdSuccess,
  fetchOrderByIdFail,
  cancelOrderRequest,
  cancelOrderSuccess,
  cancelOrderFail,
  requestReturnRequest,
  requestReturnSuccess,
  requestReturnFail,
  fetchReturnOrdersRequest,
  fetchReturnOrdersSuccess,
  fetchReturnOrdersFail,
  updateReturnStatusRequest,
  updateReturnStatusSuccess,
  updateReturnStatusFail,
  updateRefundStatusRequest,
  updateRefundStatusSuccess,
  updateRefundStatusFail,
} from '../slices/orderSlice';
import { toast } from 'react-hot-toast';
import { API_URL } from '../config/api.config';

// const API_URL = import.meta.env.VITE_API_KEY;

// Fetch User Orders
export const fetchUserOrders = () => async (dispatch) => {
  try {
    dispatch(fetchUserOrdersRequest());

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    };

    const { data } = await axios.get(`${API_URL}/api/v6/order/user-order`, config);
    dispatch(fetchUserOrdersSuccess(data.orders));
  } catch (err) {
    console.error('Fetch User Orders Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to fetch orders. Please try again.';
    dispatch(fetchUserOrdersFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};

// Delete Order
export const deleteOrder = (orderId) => async (dispatch) => {
  try {
    dispatch(deleteOrderRequest());

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    };

    await axios.delete(`${API_URL}/api/v6/order/delete-order/${orderId}`, config);
    dispatch(deleteOrderSuccess(orderId));
    toast.success('Order deleted successfully!', {
      className: 'custom-toast-enter',
    });
  } catch (err) {
    console.error('Delete Order Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to delete order. Please try again.';
    dispatch(deleteOrderFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};

// Cancel Order
export const cancelOrder = (orderId) => async (dispatch) => {
  try {
    dispatch(cancelOrderRequest());

    const config = {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    };

    const { data } = await axios.put(
      `${API_URL}/api/v6/order/update-order/${orderId}`,
      {},
      config
    );

    dispatch(cancelOrderSuccess(data));
    toast.success("Order cancelled successfully!", {
      className: "custom-toast-enter",
    });
  } catch (err) {
    console.error("Cancel Order Error:", err);
    console.error("Error Response:", err.response?.data); // Log backend response
    const errorMessage =
      err.response?.data?.error || "Failed to cancel order. Please try again.";
    dispatch(cancelOrderFail(errorMessage));
    toast.error(errorMessage, { className: "custom-toast-enter" });
  }
};

// Fetch All Orders (Admin)
export const fetchAllOrders = (clientIP) => async (dispatch) => {
  try {
    dispatch(fetchAllOrdersRequest());

    const config = {
      headers: { 
        Authorization: `Bearer ${localStorage.getItem('token')}`,
        "x-forwarded-for": clientIP,
      },
    };

    const { data } = await axios.get(`${API_URL}/api/v6/order/admin/orders`, config);
    dispatch(fetchAllOrdersSuccess(data.orders));
  } catch (err) {
    console.error('Fetch All Orders Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to fetch all orders. Please try again.';
    dispatch(fetchAllOrdersFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};

// Fetch Order by ID for Admin particular
export const fetchOrderAdminById = (orderId) => async (dispatch) => {
  try {
    dispatch(fetchOrderAdminByIdRequest());

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    };

    const { data } = await axios.get(`${API_URL}/api/v6/order/admin/order/${orderId}`, config); 
    dispatch(fetchOrderAdminByIdSuccess(data.order)); // Assuming API returns the "order" object
    toast.success('Order fetched successfully!', {
      className: 'custom-toast-enter',
    });
  } catch (err) {
    console.error('Fetch Order Admin By ID Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to fetch the order. Please try again.';
    dispatch(fetchOrderAdminByIdFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};

// Fetch Return Orders (Admin)
export const fetchReturnOrders = () => async (dispatch) => {
  try {
    dispatch(fetchReturnOrdersRequest());

    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    };

    const { data } = await axios.get(`${API_URL}/api/v6/order/admin/returns`, config);
    
    dispatch(fetchReturnOrdersSuccess(data.returnOrders));
  } catch (err) {
    console.error('Fetch Return Orders Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to fetch return orders. Please try again.';
    dispatch(fetchReturnOrdersFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};





// Fetch Order by ID
export const fetchOrderById = (orderId) => async (dispatch) => {
  try {
    dispatch(fetchOrderByIdRequest());

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    };

    const { data } = await axios.get(`${API_URL}/api/v6/order/user-order/${orderId}`, config);
    dispatch(fetchOrderByIdSuccess(data.orders[0]));
  } catch (err) {
    console.error('Fetch Order By ID Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to fetch the order. Please try again.';
    dispatch(fetchOrderByIdFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};


// Update Order Status (Admin)
export const updateOrderStatus = (orderId, orderData) => async (dispatch) => {
  try {
    dispatch(updateOrderStatusRequest());

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    };

    const { data } = await axios.put(`${API_URL}/api/v6/order/admin/update-order/${orderId}`, orderData, config);
    dispatch(updateOrderStatusSuccess(data.order));
    toast.success('Order status updated successfully!', {
      className: 'custom-toast-enter',
    });
  } catch (err) {
    console.error('Update Order Status Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to update order status. Please try again.';
    dispatch(updateOrderStatusFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};

// Update Return Status (Admin)
export const updateReturnStatus = (orderId, returnData) => async (dispatch) => {
  try {
    dispatch(updateReturnStatusRequest());

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    };

    const { data } = await axios.put(
      `${API_URL}/api/v6/order/admin/returns/${orderId}`, 
      returnData, 
      config
    );

    dispatch(updateReturnStatusSuccess(data.returnOrder));
    toast.success('Return status updated successfully!', {
      className: 'custom-toast-enter',
    });
  } catch (err) {
    console.error('Update Return Status Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to update return status. Please try again.';
    dispatch(updateReturnStatusFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};

// Update Refund Status (Admin)
export const updateRefundStatus = (orderId, refundStatus) => async (dispatch) => {
  try {
    dispatch(updateRefundStatusRequest());

    const config = {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
    };

    const { data } = await axios.put(
      `${API_URL}/api/v6/order/admin/refunds/${orderId}`,
      { refundStatus },
      config
    );
// 
    dispatch(updateRefundStatusSuccess(data.order));
    toast.success('Refund status updated successfully!', {
      className: 'custom-toast-enter',
    });
  } catch (err) {
    console.error('Update Refund Status Error:', err);
    const errorMessage = err.response?.data?.message || 'Failed to update refund status. Please try again.';
    dispatch(updateRefundStatusFail(errorMessage));
    toast.error(errorMessage, {
      className: 'custom-toast-enter',
    });
  }
};

//Send Return Request
export const requestReturn = (orderId, returnReason) => async (dispatch) => {
  try {
    dispatch(requestReturnRequest());

    const config = {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    };

    const { data } = await axios.post(
      `${API_URL}/api/v6/order/user-order/request-return/${orderId}`,
      { returnReason },
      config
    );

    dispatch(requestReturnSuccess(data));
    toast.success("Return request submitted successfully!", {
      className: "custom-toast-enter",
    });
  } catch (err) {
    console.error("Return Request Error:", err);
    const errorMessage =
      err.response?.data?.error || "Failed to submit return request. Please try again.";
    dispatch(requestReturnFail(errorMessage));
    toast.error(errorMessage, { className: "custom-toast-enter" });
  }
};




