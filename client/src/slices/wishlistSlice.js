import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({
  name: 'Wishlist',
  initialState: {
    loading: false,
    error: null,
    wishlistItems: [],
    wishlistCount: 0, // Added initial state for wishlist count
  },
  reducers: {
    addToWishlistRequest: (state) => {
      state.loading = true;
    },
    addToWishlistSuccess: (state, action) => {
      state.loading = false;
      state.wishlistItems = [...state.wishlistItems, action.payload];
      state.wishlistCount = state.wishlistItems.length; // Update count
    },
    addToWishlistFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    removeFromWishlistRequest: (state) => {
      state.loading = true;
    },
    removeFromWishlistSuccess: (state, action) => {
      state.loading = false;
      state.wishlistItems = state.wishlistItems.filter(item => item.productID !== action.payload);
      state.wishlistCount = state.wishlistItems.length; // Update count
    },
    removeFromWishlistFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    getWishlistRequest: (state) => {
      state.loading = true;
    },
    getWishlistSuccess: (state, action) => {
      state.loading = false;
      state.wishlistItems = Array.isArray(action.payload) ? action.payload : [];
      state.wishlistCount = state.wishlistItems.length; // Update count
    },
    getWishlistFail: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    }
  }
});

export const {
  addToWishlistRequest, addToWishlistSuccess, addToWishlistFail,
  removeFromWishlistRequest, removeFromWishlistSuccess, removeFromWishlistFail,
  getWishlistRequest, getWishlistSuccess, getWishlistFail
} = wishlistSlice.actions;

export default wishlistSlice.reducer;
