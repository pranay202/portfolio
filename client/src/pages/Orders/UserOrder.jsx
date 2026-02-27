import React, { useContext, useEffect, useState } from "react";
import { FaCheckCircle, FaTruck, FaBoxOpen } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { FaUndoAlt, FaTimesCircle } from "react-icons/fa";
import {
  fetchOrderById,
  deleteOrder,
  cancelOrder,
  requestReturn,
} from "../../actions/orderActions.js";
import { UnAuthorized } from "../../components/Global/UnAuthorized.jsx";
import CancelOrderModal from "./CancelOrderModal.jsx";
import { CurrencyContext } from "../../context/CurrencyContext.jsx";
import ReturnOrderModal from "./ReturnOrderModal.jsx";
import { Loader } from "lucide-react";

export const UserOrder = () => {
  const { orderID } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { orderById, loading, error } = useSelector((state) => state.order);
  const { isLogin, authLoading } = useSelector((state) => state.user);

  const [orderStatus, setOrderStatus] = useState(""); // Based on deliveryStatus
  const [isModalOpen, setIsModalOpen] = useState(false); // State to control modal visibility
  const [isReturnModalOpen, setIsReturnModalOpen] = useState(false); // State to control modal visibility
  const [authChecked, setAuthChecked] = useState(false);

  //Currency Symbol Based On IP Address
  const { currencySymbol } = useContext(CurrencyContext);

  useEffect(() => {
    if (orderID) {
      dispatch(fetchOrderById(orderID));
    }
  }, [dispatch, orderID]);

  useEffect(() => {
    if (orderById?.deliveryStatus) {
      setOrderStatus(orderById.deliveryStatus);
    }
  }, [orderById]);

  useEffect(() => {
    if (!authLoading) {
      setAuthChecked(true);
    }
  }, [authLoading]);

  if (!authChecked || authLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  //   const [authChecked, setAuthChecked] = useState(false);

  // useEffect(() => {
  //   if (isLogin !== undefined) {
  //     setAuthChecked(true);
  //   }
  // }, [isLogin]);

  // if (!authChecked) {
  //   return (
  //     <div className="h-screen flex justify-center items-center">
  //       <Loader />
  //     </div>
  //   );
  // }

  if (!isLogin) {
    return <UnAuthorized />;
  }

  const openModal = () => setIsModalOpen(true); // Function to open modal
  const closeModal = () => setIsModalOpen(false); // Function to close modal

  const openReturnModal = () => setIsReturnModalOpen(true); // Function to open modal
  const closeReturnModal = () => setIsReturnModalOpen(false); // Function to close modal

  const cancelOrderUser = () => {
    if (orderID) {
      dispatch(cancelOrder(orderID));
      navigate("/orders");
    }
  };

  const ReturnOrderUser = (returnReason) => {
    if (returnReason.trim()) {
      dispatch(requestReturn(orderID, returnReason));
      closeReturnModal();
      navigate("/orders");
    }
  }; //check

  if (loading)
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  if (error) return <div>Error: {error}</div>;

  const order = orderById;
  const user = order?.userId;
  const address = order?.address;
  const items = order?.items;

  //console.log(order);

  const total =
    order?.totalAmount +
    (isNaN(order?.discount?.discountAmount)
      ? 0
      : order?.discount?.discountAmount);

  const delivery = order?.totalAmount;

  return (
    <div className="bg-[#f9f7f5] min-h-screen p-6 pt-44">
      {/* Header Section */}
      <header className="bg-transparent border border-[#ffdd8e] border-opacity-20 text-black p-6 rounded-lg shadow-lg mb-6 transition-all hover:shadow-2xl">
        <h1 className="heading-font text-2xl md:text-3xl font-bold tracking-wide">
          Order Details
        </h1>
        <p className="cursive-font mt-2 text-md md:text-md">
          Order ID: <span className="philosopher-font">#{order?._id}</span>
        </p>
        <p className="mt-2 text-md md:text-md">
          Status:{" "}
          <span
            className={`font-semibold uppercase ${
              orderById?.orderStatus === "delivered"
                ? "text-green-500"
                : "text-yellow-500"
            }`}
          >
            {orderById?.orderStatus}
          </span>
        </p>
        <p className="cursive-font mt-2 text-md md:text-md">
          Payment Method:{" "}
          <span className="philosopher-font capitalize">
            {orderById?.paymentMethod}
          </span>
        </p>
        <p className="cursive-font mt-2 text-md md:text-md">
          Delivery Status :{" "}
          <span className="philosopher-font capitalize">
            {orderById?.deliveryStatus}
          </span>
        </p>

        <p className="cursive-font mt-2 text-md md:text-md">
          Order Date: {new Date(order?.placedAt).toLocaleDateString()}
        </p>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Section: Order Summary */}
        <div className="md:col-span-2 bg-[#f7f7f7] border-2 border-gray-400 border-opacity-20 p-6 rounded-md shadow-md">
          <h2 className="heading-font text-xl font-semibold mb-4">
            Order Summary
          </h2>
          <div className="space-y-4">
            {items?.map((item) => (
              <div className="flex items-center border-b pb-4" key={item._id}>
                <img
                  src={item.image || "default-image.jpg"}
                  alt={item.title}
                  className="w-16 h-16 rounded-md object-cover"
                />
                <div className="ml-4">
                  <h3 className="cursive-font font-semibold text-[#832729]">
                    {item.title}
                  </h3>
                  <p className="cursive-font text-sm text-gray-600">
                    Metal: {item.purity} | Size: {item.size || "N/A"}
                  </p>
                  <p className="cursive-font text-gray-600">
                    Quantity: {item.quantity}
                  </p>
                  <p className="philosopher-font text-[#b87253] font-bold mt-2">
                    {currencySymbol}
                    {item.totalPrice.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Pricing Details */}
          <div className="mt-6 border-t pt-4">
            <div className="cursive-font flex justify-between">
              <span>Subtotal:</span>
              <span className="philosopher-font">
                {currencySymbol}
                {total}
              </span>
            </div>
            {order?.discount?.discountAmount && (
              <div className="flex justify-between">
                <span>Discount:</span>
                <span className="philosopher-font">
                  - {currencySymbol}
                  {order.discount.discountAmount.toFixed(2)}
                </span>
              </div>
            )}

            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>
                {currencySymbol}
                {delivery > 500 ? 0 : 10}
              </span>
            </div>
            <div className="flex justify-between font-semibold text-lg mt-2">
              <span>Total:</span>
              <span className="philosopher-font">
                {currencySymbol}
                {order?.totalAmountAfterDelivery.toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Right Section: Customer Info */}
        <div className="bg-[#f7f7f7] border-2 border-gray-400 border-opacity-20 p-6 rounded-md shadow-md">
          <h2 className="heading-font text-xl font-semibold mb-4">
            Customer Information
          </h2>
          <p className="cursive-font">
            <span className="cursive-font font-bold">Name:</span>{" "}
            {user?.firstName} {user?.lastName}
          </p>
          <p className="cursive-font">
            <span className="cursive-font font-bold">Email:</span> {user?.email}
          </p>
          <p className="cursive-font">
            <span className="cursive-font font-bold">Phone:</span>{" "}
            <span className="philosopher-font">{address?.mobileNo}</span>
          </p>
          <p className="cursive-font">
            <span className="cursive-font font-bold">Shipping Address:</span>
          </p>
          <p className="cursive-font ml-4 text-gray-700">
            {address?.address},
            <br />
            {address?.city}, {address?.state}, {address?.country}
            <br />
            {address?.pincode}
          </p>

          {/* Delivery Information */}
          {orderStatus !== "cancelled" && (
            <div className="mt-6">
              <h3 className="cursive-font text-lg font-semibold">
                Delivery Information
              </h3>
              <p className="cursive-font mt-2">
                Shipping Method: Standard Shipping
              </p>
              <p
                className="cursive-font"
                style={{
                  color: order?.estimatedDeliveryDate ? "green" : "red",
                }}
              >
                {orderStatus === "delivered" || orderStatus === "returned"
                  ? "Delivered Date: "
                  : "Expected Delivery: "}
                {order?.estimatedDeliveryDate
                  ? new Date(order.estimatedDeliveryDate).toLocaleDateString(
                      "en-GB"
                    )
                  : "Delivery Date will be updated soon."}
              </p>
            </div>
          )}
          {orderStatus === "processing" && (
            <button
              onClick={openModal}
              className="heading-font bg-[#EAE3D4] text-[#232222] px-4 py-2 mt-4 rounded-md shadow-md hover:bg-[#b87253] hover:text-white transition"
            >
              Cancel Order
            </button>
          )}
          {orderStatus === "returned" ||
            (orderStatus === "delivered" && (
              <button
                onClick={openReturnModal} // Add a new function to handle return modal
                className="heading-font bg-[#ddd1b6] text-[#232222] px-8 py-2 mt-4 rounded-md shadow-md hover:bg-[#b87253] hover:text-white transition"
              >
                Return
              </button>
            ))}
        </div>
      </div>

      {/* Delivery Progress Bar */}
      {orderStatus === "returned" ? (
        <div className="bg-[#EAF3FA] border-l-4 border-yellow-600 text-yellow-800 p-6 rounded-lg shadow-md mb-6 mt-2 text-center">
          <h2 className="heading-font text-xl font-semibold flex items-center justify-center gap-2">
            <FaUndoAlt className="text-yellow-600 text-2xl" />
            Your Return Request has been approved.
          </h2>

          {order?.refundStatus && order?.refundStatus !== "null" && (
            <p className="text-sm font-medium bg-transparent text-yellow-900 px-3 py-1 mt-2 inline-block rounded-lg">
              Refund Status:{" "}
              <span className="cursive-font font-semibold capitalize">
                {order.refundStatus}
              </span>
            </p>
          )}

          <p className="cursive-font text-sm text-gray-700 mt-2">
            Return Status:{" "}
            <span className="font-medium capitalize">{order.returnStatus}</span>
          </p>
        </div>
      ) : orderStatus === "cancelled" ? (
        <div className="bg-red-50 border-l-4 border-red-600 text-red-800 p-6 rounded-lg shadow-md mb-6 mt-2 text-center">
          <h2 className="heading-font text-xl font-semibold flex items-center justify-center gap-2">
            <FaTimesCircle className="text-red-600 text-2xl" />
            Your order has been cancelled
          </h2>
          {order?.refundStatus && order?.refundStatus !== "null" && (
            <p className="text-sm font-medium bg-transparent text-yellow-900 px-3 py-1 mt-2 inline-block rounded-lg">
              Refund Status:{" "}
              <span className="cursive-font font-semibold capitalize">
                {order.refundStatus}
              </span>
            </p>
          )}
          <p className="cursive-font text-sm text-gray-700 mt-2">
            If this was a mistake, please contact.
          </p>
        </div>
      ) : (
        <>
          {/* Delivery Progress Bar */}
          <div className="bg-transparent border-2 border-gray-400 border-opacity-20 p-6 rounded-md shadow-lg mb-6 mt-2">
            <h2 className="heading-font text-xl font-semibold mb-4">
              Delivery Status
            </h2>
            <div className="relative flex items-center">
              {/* Progress Lines */}
              <div className="flex items-center w-full relative z-10">
                <div
                  className={`flex-1 h-1 ${
                    ["processing", "out for delivery", "delivered"].includes(
                      orderStatus
                    )
                      ? "bg-[#b87253]"
                      : "bg-gray-300"
                  } rounded-full`}
                ></div>
                <FaCheckCircle
                  className={`text-3xl ${
                    ["processing", "out for delivery", "delivered"].includes(
                      orderStatus
                    )
                      ? "text-[#b87253]"
                      : "text-gray-300"
                  }`}
                />
                <div
                  className={`flex-1 h-1 ${
                    ["out for delivery", "delivered"].includes(orderStatus)
                      ? "bg-[#b87253]"
                      : "bg-gray-300"
                  } rounded-full`}
                ></div>
                <FaTruck
                  className={`text-3xl ${
                    ["out for delivery", "delivered"].includes(orderStatus)
                      ? "text-[#b87253]"
                      : "text-gray-300"
                  }`}
                />
                <div
                  className={`flex-1 h-1 ${
                    orderStatus === "delivered" ? "bg-[#b87253]" : "bg-gray-300"
                  } rounded-full`}
                ></div>
                <FaBoxOpen
                  className={`text-3xl ${
                    orderStatus === "delivered"
                      ? "text-[#b87253]"
                      : "text-gray-300"
                  }`}
                />
              </div>
            </div>

            {/* Status Labels */}
            <div className="flex justify-between w-full mt-2">
              <span className="cursive-font text-sm text-center">
                Order Placed
              </span>
              <span className="cursive-font text-sm text-center">Shipped</span>
              <span className="cursive-font text-sm text-center">
                Delivered
              </span>
            </div>
          </div>
        </>
      )}
      {/* Modal Component */}
      <CancelOrderModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onConfirm={cancelOrderUser} // Call the delete order function when confirmed
      />

      <ReturnOrderModal
        isOpen={isReturnModalOpen}
        onClose={closeReturnModal}
        onConfirm={ReturnOrderUser} // Call the delete order function when confirmed
      />
    </div>
  );
};

export default UserOrder;
