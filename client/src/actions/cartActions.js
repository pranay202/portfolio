import axios from 'axios';
  import {
    updateCartRequest, updateCartSuccess, updateCartFail,
    getCartRequest, getCartSuccess, getCartFail
  } from '../slices/cartSlice';
  import {
    setShowLoginModalTrue,
  } from "../slices/userSlice";
  import { toast } from 'react-hot-toast';
import { API_URL } from '../config/api.config';

  // const API_URL = import.meta.env.VITE_API_KEY;

  // Action to update the cart (add, update, remove items)
  export const updateCart = (productId, quantity, size, weight, purity) => async (dispatch) => {
    try {
      dispatch(updateCartRequest());

      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      };

      const { data } = await axios.post(`${API_URL}/api/v4/cart/update`, { productId, quantity, size, weight, purity }, config);

      // Assuming the response contains the updated cart data
      dispatch(updateCartSuccess(data.cart));
      // toast.success('Cart updated successfully!', {
      //   className: 'custom-toast-enter',
      // });
    } catch (err) {
      console.error('Update Cart Error:', err);
      console.log(err.message)

      const errorMessage = err.response && err.response.data && err.response.data.message
        ? err.response.data.message
        : 'Failed to update the cart. Please try again.';

      dispatch(updateCartFail(errorMessage));
      dispatch(setShowLoginModalTrue());
      //toast.error("Login to add Product to Cart.");
      console.log(err.message)
    }
  };

  // Action to fetch the cart for the authenticated user
  export const getCart = (clientIP) => async (dispatch) => {
    try {
      dispatch(getCartRequest());

      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          "x-forwarded-for": clientIP,
        },
      };
      console.log("Message from the cart action"+clientIP);
      

      const { data } = await axios.get(`${API_URL}/api/v4/cart/get-cart`, config);

      dispatch(getCartSuccess(data.cart));
    } catch (err) {
      console.error('Get Cart Error:', err);

      const errorMessage = err.response && err.response.data && err.response.data.message
        ? err.response.data.message
        : 'Failed to fetch the cart. Please try again later.';

      dispatch(getCartFail(errorMessage));
      // toast.error("Login First to access");
    }
  };