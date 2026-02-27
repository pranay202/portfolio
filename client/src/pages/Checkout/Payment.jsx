import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { useDispatch, useSelector } from "react-redux";
import { useContext } from "react";
import { ClientIPContext } from "../../context/ClientIPContext";
import { CurrencyContext } from "../../context/CurrencyContext";
import { clearCart } from "../../slices/cartSlice";
import { getCart } from "../../actions/cartActions";
import { Loader } from "../../components/Global/Loader";
import { API_URL } from "../../config/api.config";

// const API_URL = import.meta.env.VITE_API_KEY;

export const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const {
    selectedAddress,
    cartItems,
    totalCartPrice,
    afterDiscountCartPrice,
    discount,
    _id,
    cartDeliveryPrice,
  } = location.state || {};
  const { isLogin } = useSelector((state) => state.user);
  const clientIP = useContext(ClientIPContext);

  const addressId = selectedAddress?._id;
  const cartId = _id;

  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);
  const [paymentError, setPaymentError] = useState("");

  //Currency Symbol Based On IP Address
  const { currencySymbol } = useContext(CurrencyContext);

  // Function to dynamically load the Razorpay script
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    try {
      setLoading(true);
      setPaymentError("");

      // Load the Razorpay script dynamically
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        setPaymentError("Failed to load Razorpay SDK. Please try again.");
        setLoading(false);
        return;
      }

      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "x-forwarded-for": clientIP,
        },
      };
      
      const response = await axios.post(
        `${API_URL}/api/v6/order/create-order/${addressId}/${cartId}`,
        { paymentMethod: "razorpay" },
        config
      );

      console.log("API Response:", response.data);

      const razorpayOrder = response.data.razorpayOrder;
      console.log("Razorpay Order:", razorpayOrder);

      const options = {
        key: "rzp_live_X7IYtXu4HvXNX2", 
        amount: razorpayOrder.amount, 
        currency: "INR",
        name: "Dkraj Jewels",
        description: "Payment for order",
        order_id: razorpayOrder.id,
        handler: async function (response) {
          // Step 3: Capture the payment details
          const razorpayPaymentId = response.razorpay_payment_id;
          const razorpayOrderId = response.razorpay_order_id;
          const razorpaySignature = response.razorpay_signature;

          setRedirecting(true); // Start showing loader before navigating

          // Step 4: Send payment details to the backend for verification and order creation
          const orderResponse = await axios.post(
            `${API_URL}/api/v6/order/create-order/${addressId}/${cartId}`,
            {
              razorpayPaymentId,
              razorpayOrderId,
              razorpaySignature,
              paymentMethod: "razorpay",
            },
            config
          );

          // Redirect to order success page
          console.log(orderResponse.data.order);
          const orderHistory = orderResponse.data.order;
          console.log("From payment", orderHistory);

          // Dispatch actions to update cart state
          dispatch(clearCart()); // Clear the cart in Redux
          dispatch(getCart()); // Fetch the latest cart data

          setTimeout(() => {
            navigate(
              `/payment/payment-success/${orderResponse.data.order._id}`,
              { state: { orderHistory } }
            );
          }, 1000); // Simulate delay before redirecting
        },
        prefill: {
          name: "Customer Name",
          email: "customer@example.com",
          contact: "1234567890",
        },
        theme: {
          color: "#F37254",
        },
      };
      // **Clear cached products after update**
      Object.keys(localStorage).forEach((key) => {
        if (key.startsWith("products_")) {
          localStorage.removeItem(key);
        }
      });
      // Step 3: Initialize Razorpay
      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();

      setLoading(false);
    } catch (error) {
      setLoading(false);
      setPaymentError("There was an error processing your payment.");
      console.error("error from catch", error);
    }
  };

  if (!isLogin) {
    return <UnAuthorized />;
  }

  return (
    <div className="bg-[#f9f7f5] min-h-screen flex items-center justify-center p-6 pt-36 md:pt-44">
        {redirecting ? (
          <div className="flex items-center justify-center min-h-screen">
            <Loader />
          </div>
        ) : (
          <>
          <div className="bg-white shadow-lg rounded-lg w-full max-w-3xl p-8">
            {/* Title */}
            <h2 className="heading-font text-3xl text-center font-semibold text-[#832729] mb-6">
              Order Summary
            </h2>

            {/* Two-Column Section */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mb-8">
              {/* Delivery Address */}
              <div>
                <h3 className="heading-font text-lg font-medium text-[#b87253] mb-2">
                  Delivery Address
                </h3>
                <p className="cursive-font text-gray-700">
                  {selectedAddress?.name || "John Doe"}
                </p>
                <p className="cursive-font text-gray-700">
                  {selectedAddress?.address}
                </p>
                <p className="cursive-font text-gray-700">
                  {selectedAddress?.landmark}
                </p>
              </div>

              {/* Delivery Summary */}
              <div className="bg-transparent md:pl-4 mt-2 md:mt-0 shadow-sm">
                <h3 className="heading-font text-lg font-medium text-[#b87253] mb-2">
                  Delivery Summary
                </h3>
                <p className="cursive-font text-gray-700">
                  Method: Standard Delivery
                </p>
                <p className="cursive-font text-gray-700">
                  Estimated Delivery: 3-7 Business Days
                </p>
                <p className="cursive-font text-gray-700">Tracking: Enabled</p>
              </div>
            </div>

            {/* Product Details Section */}
            <div className="mb-8">
              <h3 className="heading-font text-lg font-medium text-[#b87253] mb-4">
                Products in Your Cart
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cartItems.map((item) => (
                  <div
                    key={item._id || item.productId}
                    className="flex items-center bg-[#f9f7f5] border border-[#EAE3D4] rounded-md p-4 shadow-sm"
                  >
                    {/* Product Image */}
                    <img
                      src={item.image || "default-image.jpg"}
                      alt="Product"
                      className="w-20 h-20 rounded-md object-cover"
                    />
                    <div className="cursive-font ml-4 flex-1">
                      <h4 className="text-lg font-medium text-[#232222]">
                        {item.title}
                      </h4>
                      <p className="text-gray-700">{item.gender}</p>
                      <p className="text-gray-700">
                        Quantity:{" "}
                        <span className="philosopher-font">
                          {item.quantity}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Section */}
            <div className="cursive-font border-t border-gray-300 pt-6">
              <div className="flex justify-between items-center mb-4">
                <span className="cursive-font text-gray-700">Item Price</span>
                <span className="philosopher-font text-[#232222] font-medium">
                  {currencySymbol} {totalCartPrice}
                </span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="cursive-font text-gray-700">Delivery Fee</span>
                <span className="philosopher-font text-[#232222] font-medium">
                  {" "}
                  {currencySymbol} {cartDeliveryPrice}
                </span>
              </div>
              {discount && (
                <>
                  <div className="flex justify-between items-center mb-4">
                    <span className="cursive-font text-gray-700">
                      Discount Applied
                    </span>
                    <span className="philosopher-font text-[#232222] font-medium">
                      {" "}
                      - {currencySymbol}{" "}
                      {isNaN(discount.discountAmount)
                        ? "0"
                        : discount.discountAmount}
                    </span>
                  </div>
                </>
              )}
              <div className="flex justify-between items-center border-t border-gray-300 pt-4">
                <span className="cursive-font text-xl font-semibold text-[#832729]">
                  Total
                </span>
                <span className="philosopher-font text-xl font-semibold text-[#832729]">
                  {currencySymbol} {afterDiscountCartPrice}
                </span>
              </div>
            </div>

            {/* Pay Now Button */}
            <button
              onClick={handlePayment}
              className="heading-font w-full bg-[#EAE3D4] hover:bg-[#b87253] text-[#232222] font-semibold text-lg py-3 rounded-md mt-8 transition duration-200"
            >
              Pay Now
            </button>
      </div>
          </>
        )}
    </div>
  );
};

export default Payment;
