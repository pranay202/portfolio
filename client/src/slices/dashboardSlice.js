import { createSlice } from "@reduxjs/toolkit";

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    loading: false,
    updateLoading: false,
    error: null,
    growthData: {
      weekly: {
        totalSales: 0,
        totalOrders: 0,
        growthSales: 0,
        growthOrders: 0,
      },
      monthly: {
        totalSales: 0,
        totalOrders: 0,
        growthSales: 0,
        growthOrders: 0,
      },
      quarterly: {
        totalSales: 0,
        totalOrders: 0,
        growthSales: 0,
        growthOrders: 0,
      },
      yearly: {
        totalSales: 0,
        totalOrders: 0,
        growthSales: 0,
        growthOrders: 0,
      },
    },
    dashboardData: {
      totalSales: 0,
      totalOrders: 0,
      totalProducts: 0,
      totalUsers: 0,
      totalNonReturnOrders: 0,
      returnedProducts: 0, // New field to store returned products
    },
    discountData: null,
  },
  reducers: {
    getGrowthRequest: (state) => {
      state.loading = true;
    },
    getGrowthSuccess: (state, action) => {
      state.loading = false;
      state.growthData = action.payload;
    },
    getGrowthFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    getDashboardRequest: (state) => {
      state.loading = true;
    },
    getDashboardSuccess: (state, action) => {
      state.loading = false;
      state.dashboardData = {
        ...action.payload,
        returnedProducts:
          action.payload.totalOrders - action.payload.totalNonReturnOrders, // Calculate returned products
      };
    },
    getDashboardFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    addDiscountRequest: (state) => {
      state.loading = true;
    },
    addDiscountSuccess: (state, action) => {
      state.loading = false;
      state.discountData = action.payload;
    },
    addDiscountFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    updateRefundStatusRequest: (state) => {
      state.updateLoading = true;
    },
    updateRefundStatusSuccess: (state, action) => {
      state.updateLoading = false;
    },
    updateRefundStatusFail: (state, action) => {
      state.updateLoading = false;
      state.error = action.payload;
    },
  },
});

export const {
  getGrowthRequest,
  getGrowthSuccess,
  getGrowthFail,
  getDashboardRequest,
  getDashboardSuccess,
  getDashboardFail,
  addDiscountRequest,
  addDiscountSuccess,
  addDiscountFail,
  updateRefundStatusRequest,
  updateRefundStatusSuccess,
  updateRefundStatusFail,
} = dashboardSlice.actions;
export default dashboardSlice.reducer;
