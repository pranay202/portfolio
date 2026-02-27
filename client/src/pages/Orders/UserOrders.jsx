import React, { useState, useEffect, useContext } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { GoDotFill } from "react-icons/go";
import { fetchUserOrders } from "../../actions/orderActions.js";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { CurrencyContext } from "../../context/CurrencyContext.jsx";
import { Loader } from "lucide-react";

export const UserOrders = () => {
  const dispatch = useDispatch();
  const { userOrders, loading, error } = useSelector((state) => state.order);
  const { isLogin, authLoading } = useSelector((state) => state.user);
  const [authChecked, setAuthChecked] = useState(false);

  const [selectedStatus, setSelectedStatus] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  //Currency Symbol Based On IP Address
  const { currencySymbol } = useContext(CurrencyContext);

  // Fetch orders when the component mounts
  useEffect(() => {
    if (isLogin) {
      dispatch(fetchUserOrders());
    }
  }, [dispatch, isLogin]);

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

  if (!isLogin) {
    return <UnAuthorized />;
  }

  // Filter orders based on status and search term
  const filteredOrders = userOrders
    .filter((order) => {
      const matchesStatus =
        selectedStatus === "" ||
        order.deliveryStatus.toLowerCase() === selectedStatus.toLowerCase();
      const matchesSearch = order.items.some((item) =>
        item.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => new Date(b.placedAt) - new Date(a.placedAt));

  const getStatusStyle = (status) => {
    switch (status.toLowerCase()) {
      case "delivered":
        return { color: "green", dotColor: "green" };
      case "out for delivery":
        return { color: "black", dotColor: "black" };
      case "processing":
        return { color: "blue", dotColor: "blue" };
      case "cancelled":
        return { color: "red", dotColor: "red" };
      default:
        return { color: "gray", dotColor: "gray" };
    }
  };

  if (loading)
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader />
      </div>
    );

  return (
    <div className="min-h-screen bg-white py-10 lg:px-24 pt-48">
      <div className="container mx-auto px-4">
        {/* Filters */}
        <div className="bg-white p-4 border border-gray-400 border-opacity-40 shadow-md rounded-lg mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <input
            type="text"
            placeholder="Search for an order..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-[#b87253]"
          />
          <h1 className="heading-font text-4xl font-bold text-[#b87253] mb-0 text-center">
            Your Orders
          </h1>
          <select
            className="cursive-font border border-gray-300 rounded-lg px-4 py-2 w-full md:w-1/4 focus:outline-none focus:ring-2 focus:ring-[#b87253]"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="">All Statuses</option>
            <option value="processing">Processing</option>
            <option value="out for delivery">Out For Delivery</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        {/* Orders Grid */}
        {loading ? (
          <div className="text-center mt-12">
            <p className="cursive-font text-gray-600">Loading your orders...</p>
          </div>
        ) : error ? (
          <div className="text-center mt-12">
            <p className="cursive-font text-red-600">{error}</p>
          </div>
        ) : filteredOrders.length > 0 ? (
          <div className="grid gap-14 sm:grid-cols-1 md:grid-cols-2 xl:grid-cols-3">
            {filteredOrders.map((order) => {
              const { color, dotColor } = getStatusStyle(order.deliveryStatus);
              return (
                <div
                  key={order._id}
                  className="p-8 bg-transparent border border-[#eba385] shadow-lg rounded-xl transform transition-transform hover:scale-105 hover:shadow-2xl"
                >
                  <div className="flex flex-col items-center mb-4">
                    <div className="md:w-48 md:h-48 w-40 h-40 overflow-hidden rounded-lg border border-gray-200">
                      <img
                        className="w-full h-full object-cover"
                        src={order.items[0]?.image || "default-image.jpg"}
                        alt={order.items[0]?.title || "Product"}
                      />
                    </div>
                  </div>

                  {/* Product Titles */}
                  <h2 className="heading-font text-2xl font-semibold text-gray-800 mb-2">
                    {order.items.map((item) => item.title).join(", ")}
                  </h2>

                  {/* Total Price */}
                  <p className="cursive-font text-gray-600 text-md mb-2 font-medium">
                    Price:{" "}
                    <span className="philosopher-font">
                      {currencySymbol} {order.totalAmountAfterDelivery}
                    </span>
                  </p>

                  {/* Placed At Date */}
                  <p className="cursive-font text-gray-600 text-sm mb-1">
                    Placed At:{" "}
                    {new Date(order.placedAt).toLocaleDateString("en-GB")}{" "}
                    {/* dd/mm/yyyy format */}
                  </p>

                  {/* Status */}
                  <div className="cursive-font flex items-center gap-2 mb-4">
                    <GoDotFill style={{ color: dotColor }} />
                    <span style={{ color }} className="cursive-font uppercase">
                      {order.deliveryStatus}
                    </span>
                  </div>

                  {/* View Details Button */}
                  <div className="text-right">
                    <Link
                      to={`/order/${order._id}`}
                      className="heading-font bg-[#EAE3D4] text-[#232222] hover:bg-[#b87253] hover:text-white px-4 py-3 rounded-lg text-sm font-medium transition duration-200"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center mt-12">
            <p className="text-gray-600">No orders found for this filter.</p>
          </div>
        )}
        <div className="text-center mt-12">
          <Link
            to="/shop"
            className="bg-[#EAE3D4] text-[#232222] hover:bg-[#b87253] hover:text-white px-8 py-2 rounded-lg shadow-lg hover:border-[#232222] border transition duration-200"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
};
