import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import productReducer from './slices/productSlice';
import wishlistSlice from './slices/wishlistSlice';
import cartSlice from './slices/cartSlice';
import addressSlice from './slices/addresSlice';
import orderSlice from './slices/orderSlice'; // Import the order slice
import dashboardSlice from './slices/dashboardSlice';

export const store = configureStore({
  reducer: {
    user: userReducer,
    product: productReducer,
    wishlist: wishlistSlice,
    cart: cartSlice,
    address: addressSlice,
    order: orderSlice, // Add the order slice to the store
    dashboard: dashboardSlice,
  },
});
