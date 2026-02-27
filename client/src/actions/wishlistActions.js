import axios from 'axios';
import {
    addToWishlistRequest, addToWishlistSuccess, addToWishlistFail,
    removeFromWishlistRequest, removeFromWishlistSuccess, removeFromWishlistFail,
    getWishlistRequest, getWishlistSuccess, getWishlistFail
} from '../slices/wishlistSlice';
import { toast } from 'react-hot-toast';
import {
    setShowLoginModalTrue,
} from "../slices/userSlice";
import { API_URL } from '../config/api.config';

// const API_URL = import.meta.env.VITE_API_URL;


// Get Wishlist Action
export const getWishlist = (clientIP) => async (dispatch) => {
    try {
        dispatch(getWishlistRequest());

        const config = {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
                "x-forwarded-for": clientIP,
            },
        };

        // Make sure to update the URL according to your API endpoint
        const { data } = await axios.get(`${API_URL}/api/v3/wishlist/getWishlist`, config);

        // Verify the actual structure of the response data
        if (data && Array.isArray(data)) {
            dispatch(getWishlistSuccess(data)); // Adjust if needed based on actual response structure
        } else {
            throw new Error("Unexpected response structure");
        }
    } catch (err) {
        console.error("Get Wishlist Error:", err);

        const errorMessage = err.response && err.response.data && err.response.data.message
            ? err.response.data.message
            : "Failed to fetch wishlist. Please try again later.";

        dispatch(getWishlistFail(errorMessage));
        // toast.error("Login first to access");
    }
};


// Add to Wishlist Action
export const addToWishlist = (productId) => async (dispatch) => {
    try {
        dispatch(addToWishlistRequest());

        const config = {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        };

        const { data } = await axios.post(`${API_URL}/api/v3/wishlist/addToWishlist`, { productId }, config);

        // Assuming the response contains the new wishlist item in 'data.wishlistItem'
        dispatch(addToWishlistSuccess(data.wishlistItem));

        dispatch(getWishlist());
        toast.success('Added To Wishlist!', {
            className: 'custom-toast-enter',
        });
    } catch (err) {
        console.error("Add to Wishlist Error:", err);

        // Ensure the error message exists
        const errorMessage = err.response && err.response.data && err.response.data.message
            ? err.response.data.message
            : "Something went wrong. Please try again.";

        dispatch(addToWishlistFail(errorMessage));
        dispatch(setShowLoginModalTrue());
    }
};


// Remove from Wishlist Action
export const removeFromWishlist = (productId) => async (dispatch) => {
    try {
        dispatch(removeFromWishlistRequest());

        const config = {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`,
            },
        };

        await axios.delete(`${API_URL}/api/v3/wishlist/deleteWishlist/${productId}`, config);

        dispatch(removeFromWishlistSuccess(productId));
        // toast.success("Removed from Wishlist!", {
        //     className: 'custom-toast-enter',
        // });
    } catch (err) {
        console.error("Remove from Wishlist Error:", err);

        const errorMessage = err.response && err.response.data && err.response.data.message
            ? err.response.data.message
            : "Something went wrong. Please try again.";

        dispatch(removeFromWishlistFail(errorMessage));
        if (errorMessage === 'jwt malformed') {
            //toast.error('Login First to add to wishlist');
        } else {
            toast.error(errorMessage, {
                className: 'custom-toast-enter',
            });
        }

    }
};
