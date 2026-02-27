import React, { useContext, useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { getCart, updateCart } from "../../actions/cartActions";
import { Loader } from "../../components/Global/Loader";
import { setShowLoginModalTrue } from "../../slices/userSlice";
import { FaTrash } from "react-icons/fa";
import ConfirmModal from "./ConfirmModal";
import LogoBoxes from "./LogoBoxes";
import Coupon from "../Checkout/Coupon";

import { ClientIPContext } from "../../context/ClientIPContext";
import { CurrencyContext } from "../../context/CurrencyContext";
import { API_URL } from "../../config/api.config";

// const API_URL = import.meta.env.VITE_API_KEY;

export const Cart = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal visibility state
  const [productToRemove, setProductToRemove] = useState(null); // Track product to remove
  const [discount, setDiscount] = useState(null); // Discount information

  const clientIP = useContext(ClientIPContext);
  const { currencySymbol } = useContext(CurrencyContext);

  const cart = useSelector((state) => state.cart);
  const cartDeliveryPrice = cart?.deliveryCharge;
  const {
    cartItems = [],
    totalCartPrice = 0,
    _id,
    afterDiscountCartPrice,
  } = cart;

  const token = localStorage.getItem("token");
  

  useEffect(() => {
    if (token) {
      const fetchCart = async () => {
        setLoading(true);
        await dispatch(getCart(clientIP));
        setLoading(false);
      };

      fetchCart();
    }
  }, [dispatch, token]);

  // Fetch the discount applied when the cart is loaded
  useEffect(() => {
    const fetchDiscount = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/v7/discount/check-discount`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "x-forwarded-for": clientIP,
            },
          }
        );

        if (response.ok) {
          const data = await response.json();
          setDiscount(data.discountApplied);
          dispatch(getCart(clientIP));
        } else {
          console.error("Failed to fetch discount");
        }
      } catch (error) {
        console.error("Error fetching discount:", error);
      }
    };

    fetchDiscount();
  }, [token, dispatch, afterDiscountCartPrice]);

  const openRemoveModal = (productId) => {
    setProductToRemove(productId);
    setIsModalOpen(true);
  };

  const handleCartItemRemove = async () => {
    if (productToRemove) {
      await dispatch(updateCart(productToRemove, 0));
      await dispatch(getCart(clientIP));
      setProductToRemove(null);
    }
  };

  const handleCheckout = () => {
    navigate("/checkout", {
      state: {
        cartItems,
        totalCartPrice,
        afterDiscountCartPrice,
        discount,
        _id,
        cartDeliveryPrice,
      },
    });
  };

  if (!token) {
    const handleOpenLoginModal = () => {
      dispatch(setShowLoginModalTrue());
    };

    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-transparent">
        <img
          src="/assets/Cart/cart-login-logo.webp"
          alt="Login Required"
          className="w-44 h-44 lg:w-86 lg:h-86 md:mt-24"
        />
        <p className="cursive-font text-xl font-semibold mb-4">
          Please login to access your cart
        </p>
        <button
          onClick={handleOpenLoginModal}
          className="cursive-font font-semibold px-6 py-2 text-black bg-[#ffe1a2] rounded hover:bg-[#ffd67f] shadow-lg"
        >
          Go to Login
        </button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 md:pt-36 pt-24">
      <div className="flex flex-col items-center">
        <p className="heading-font text-center text-3xl md:text-4xl font-semibold mb-0 mt-10">
          Your Bag
        </p>

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-4 text-center">
            <img src="/assets/Cart/cart.webp" alt="empty-cart" />
            <p className="cursive-font text-lg font-medium mb-8">
              Your bag is currently empty.
            </p>
            <Link
              to="/shop"
              className="cursive-font bg-[#EAE3D4] text-[#232222] hover:bg-[#b87253] hover:text-white transition px-6 py-2 rounded"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div>
            <div className="flex items-center lg:items-start flex-col md:flex md:flex-col lg:flex-row md:gap-8 w-full md:px-10 px-5 py-5">
              <div className="md:w-5/6 lg:w-4/6 w-full flex flex-col gap-6 border-gray-400 border-opacity-40">
                {cartItems.map((product) => (
                  <div
                    key={product.productId}
                    className="p-4 bg-transparent flex flex-col sm:flex-row items-start gap-4 border-b-2"
                  >
                    <div className="w-full sm:w-1/4 md:w-1/5 overflow-hidden rounded-md border border-gray-200">
                      <img
                        className="w-full h-full object-cover"
                        src={product.image}
                        alt={product.title}
                      />
                    </div>

                    <div className="flex-1 ml-8 sm:mr-24">
                      <div className="gap-16 md:gap-0 ">
                        <div className="flex justify-end">
                          <p className="cursive-font text-gray-500 ">
                            Quantity: {product.quantity}
                          </p>
                        </div>
                        <div>
                          <h2 className="heading-font text-2xl text-[#832729] font-semibold truncate" onClick={()=>navigate(`/shop/product/${product.productId}`)}>
                            {product.title}
                          </h2>
                        </div>
                      </div>
                      <p className="cursive-font text-[#2c2c2c] text-sm text-opacity-50 font-semibold mt-1">
                        Weight: {product.weight}{" "}
                        {product.size && ` | Size: ${product.size}`}
                      </p>
                      <p className="philosopher-font text-[#3e3e3e] mt-2 font-medium text-2xl">
                        {currencySymbol}
                        {product.price}
                      </p>
                      <div className="flex items-center gap-4 mt-8">
                        <button
                          onClick={() => openRemoveModal(product.productId)}
                          className="text-gray-800 hover:text-black flex items-center gap-2"
                        >
                          <FaTrash size={14} className="text-[#704344]" />{" "}
                          <span className="cursive-font">Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {/* <LogoBoxes /> */}
              </div>

              {/* Order Summary */}
              <div className="flex flex-col">
                <div className="mb-4 border border-[#832729] border-opacity-35 p-2 rounded-lg shadow-lg">
                  <Coupon />
                </div>
                <div
                  className="lg:w-full sm:w-4/6 w-full bg-gray-100 border shadow-md rounded-lg p-6 mt-8 md:mt-0"
                  style={{ maxHeight: "300px", overflowY: "auto" }}
                >
                  <p className="heading-font text-[#832729] text-2xl font-medium mb-4">
                    Order Summary
                  </p>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="cursive-font">Subtotal</span>
                    <span className="pholosopher-font">
                      {currencySymbol} {totalCartPrice}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="cursive-font">Shipping Fee</span>
                    <span className="pholosopher-font">
                      {currencySymbol} {cart?.deliveryCharge}
                    </span>
                  </div>
                  {/* Display Discount Applied */}
                  <div className="flex justify-between text-sm mb-2">
                    <span className="cursive-font">Discount Applied</span>
                    <span className="pholosopher-font">
                      - {currencySymbol}{" "}
                      {isNaN(discount?.discountAmount)
                        ? "0"
                        : discount.discountAmount}
                    </span>
                  </div>

                  <div className="flex justify-between text-md border-t border-gray-300 pt-4 mt-4">
                    <span className="heading-font font-medium text-[#832729]">
                      Total
                      <span className="text-[12px]">
                        {" "}
                        ( Inc. of all Taxes ){" "}
                      </span>
                    </span>
                    <span className="cursive-font font-medium text-[#832729]">
                      {currencySymbol} {afterDiscountCartPrice}
                    </span>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="bg-[#e8d8b6] text-[#232222] heading-font font-bold w-full mt-4 py-2 rounded hover:bg-[#b87253] hover:text-white transition "
                  >
                    CHECKOUT
                  </button>
                </div>
              </div>
            </div>
            <div className="px-18 lg:px-22 xl:px-72 hidden lg:block">
              <LogoBoxes />
            </div>
          </div>
        )}
      </div>

      {/* Confirm Modal */}
      <ConfirmModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleCartItemRemove}
      />
    </div>
  );
};
