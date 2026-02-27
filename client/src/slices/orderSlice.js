import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
  name: "order",
  initialState: {
    loading: false,
    error: null,
    userOrders: [],
    orderById: null, // New state to store order by ID
    allOrders: [],
    orderAdminById: null, // New state to store order by ID of particular admin only
    updatedAt: null,
    returnRequests: [],
    cancelledOrdersCount: 0,
    returnedOrdersCount : 0,
  },
  reducers: {
    // Fetch User Orders
    fetchUserOrdersRequest: (state) => {
      state.loading = true;
    },
    fetchUserOrdersSuccess: (state, action) => {
      state.loading = false;
      state.userOrders = action.payload;
    },
    fetchUserOrdersFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch Return Orders (Admin)
    fetchReturnOrdersRequest: (state) => {
      state.loading = true;
    },
    fetchReturnOrdersSuccess: (state, action) => {
      state.loading = false;
      state.returnRequests = action.payload;
    },
    fetchReturnOrdersFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch Order by ID
    fetchOrderByIdRequest: (state) => {
      state.loading = true;
    },
    fetchOrderByIdSuccess: (state, action) => {
      state.loading = false;
      state.orderById = action.payload;
    },
    fetchOrderByIdFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Delete Order
    deleteOrderRequest: (state) => {
      state.loading = true;
    },
    deleteOrderSuccess: (state, action) => {
      state.loading = false;
      state.userOrders = state.userOrders.filter(
        (order) => order._id !== action.payload
      );
    },
    deleteOrderFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Cancel Order
    cancelOrderRequest: (state) => {
      state.loading = true;
    },
    cancelOrderSuccess: (state, action) => {
      state.loading = false;
      if (state.orderById && state.orderById._id === action.payload._id) {
        state.orderById.orderStatus = "cancelled";
      }
      state.userOrders = state.userOrders.map((order) =>
        order._id === action.payload._id
          ? { ...order, orderStatus: "cancelled" }
          : order
      );
    },
    cancelOrderFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Fetch All Orders (Admin)
    fetchAllOrdersRequest: (state) => {
      state.loading = true;
    },
    fetchAllOrdersSuccess: (state, action) => {
      state.loading = false;
      state.allOrders = action.payload;
      state.cancelledOrdersCount = action.payload.filter(order => order.orderStatus === "cancelled").length;
      state.returnedOrdersCount = action.payload.filter(order => order.deliveryStatus === "returned").length;
    },
    fetchAllOrdersFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    fetchOrderAdminByIdRequest: (state) => {
      state.loading = true;
    },
    fetchOrderAdminByIdSuccess: (state, action) => {
      state.loading = false;
      state.orderAdminById = action.payload;
    },
    fetchOrderAdminByIdFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update Order Status (Admin)
    updateOrderStatusRequest: (state) => {
      state.loading = true;
    },
    updateOrderStatusSuccess: (state, action) => {
      state.loading = false;
      const index = state.allOrders.findIndex(
        (order) => order._id === action.payload._id
      );
      if (index !== -1) {
        state.allOrders[index] = action.payload;
      }
    },
    updateOrderStatusFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Updating Return Status (Admin)
    updateReturnStatusRequest: (state) => {
      state.loading = true;
    },
    updateReturnStatusSuccess: (state, action) => {
      state.loading = false;

      if (
        !action.payload ||
        !action.payload.orderId ||
        !action.payload.returnStatus
      ) {
        console.error("Invalid payload:", action.payload); // Log the issue if payload is invalid
        return;
      }
      const { orderId, returnStatus } = action.payload;

      // Update the status in userOrders and returnRequests if the return is updated
      state.returnRequests = state.returnRequests.map((returnRequest) =>
        returnRequest.orderId === orderId
          ? { ...returnRequest, returnStatus } // Update the return status in the request
          : returnRequest
      );
      state.userOrders = state.userOrders.map((order) =>
        order._id === orderId
          ? { ...order, returnStatus } // Update the return status in user orders
          : order
      );
    },
    updateReturnStatusFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Submit Return Request
    requestReturnRequest: (state) => {
      state.loading = true;
    },
    requestReturnSuccess: (state, action) => {
      state.loading = false;
      const { orderId, returnReason } = action.payload;

      // Update order in userOrders
      state.userOrders = state.userOrders.map((order) =>
        order._id === orderId
          ? { ...order, orderStatus: "return requested", returnReason }
          : order
      );

      // Update order if it's currently viewed
      if (state.orderById && state.orderById._id === orderId) {
        state.orderById.orderStatus = "return requested";
        state.orderById.returnReason = returnReason;
      }
    },
    requestReturnFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // Update Refund Status (Admin) - NEW
    updateRefundStatusRequest: (state) => {
      state.loading = true;
    },
    updateRefundStatusSuccess: (state, action) => {
      state.loading = false;
    
      const updatedOrder = action.payload; // This is the full order object
    
      if (!updatedOrder || !updatedOrder._id || !updatedOrder.refundStatus) {
        console.error("Invalid payload:", updatedOrder);
        return;
      }
    
      const { _id: orderId, refundStatus } = updatedOrder;
    
      // Update refund status in relevant states
      state.allOrders = state.allOrders.map((order) =>
        order._id === orderId ? { ...order, refundStatus } : order
      );
      state.userOrders = state.userOrders.map((order) =>
        order._id === orderId ? { ...order, refundStatus } : order
      );
      if (state.orderById && state.orderById._id === orderId) {
        state.orderById.refundStatus = refundStatus;
      }
    },
    updateRefundStatusFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchUserOrdersRequest,
  fetchUserOrdersSuccess,
  fetchUserOrdersFail,
  fetchReturnOrdersRequest, 
  fetchReturnOrdersSuccess, 
  fetchReturnOrdersFail, 
  fetchOrderByIdRequest,
  fetchOrderByIdSuccess,
  fetchOrderByIdFail,
  deleteOrderRequest,
  deleteOrderSuccess,
  deleteOrderFail,
  cancelOrderRequest,
  cancelOrderSuccess,
  cancelOrderFail,
  fetchAllOrdersRequest,
  fetchAllOrdersSuccess,
  fetchAllOrdersFail,
  fetchOrderAdminByIdRequest,
  fetchOrderAdminByIdSuccess,
  fetchOrderAdminByIdFail,
  updateOrderStatusRequest,
  updateOrderStatusSuccess,
  updateOrderStatusFail,
  updateReturnStatusRequest,
  updateReturnStatusSuccess,
  updateReturnStatusFail,
  requestReturnRequest,
  requestReturnSuccess,
  requestReturnFail,
  updateRefundStatusRequest,
  updateRefundStatusSuccess,
  updateRefundStatusFail,
} = orderSlice.actions;

export default orderSlice.reducer;
