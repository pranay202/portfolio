import React, { useContext } from "react";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { useLocation, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { CurrencyContext } from "../../context/CurrencyContext";

const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Extract order history from location state
  const { orderHistory } = location.state || {};
  const { isLogin } = useSelector((state) => state.user);

  //Currency Symbol Based On IP Address
  const { currencySymbol } = useContext(CurrencyContext);

  const goToOrders = () => {
    navigate("/orders");
  };

  if (!orderHistory) {
    return (
      <div className="payment-success-container bg-[#f9f7f5] py-8 px-4 lg:px-16 text-center">
        <h2 className="text-3xl font-bold mt-16 text-[#b87253]">
          No order details found.
        </h2>
      </div>
    );
  }

  if (!isLogin) {
    return <UnAuthorized />;
  }


  const {
    _id,
    paymentId,
    paymentMethod,
    placedAt,
    deliveryStatus,
    totalAmount,
    items,
    address,
  } = orderHistory;

  const DeliveryAmount = totalAmount > 500 ? 0 : 10;

  const TotalPayment = totalAmount + DeliveryAmount;



  return (
    <div className="payment-success-container bg-[#f9f7f5] py-8 px-4 lg:px-16">
      <div className="text-center mb-8 mt-28 md:mt-40">
        <CheckCircleIcon
          style={{ fontSize: "60px", color: "#b87253" }}
          className="mb-4 animate-bounce"
        />
        <h2 className="heading-font text-3xl font-bold mt-0 text-[#232222]">
          Payment Successful
        </h2>
        <p className="cursive-font text-gray-500 mt-2">
          Thank you for your purchase! Below are the details of your order.
        </p>
      </div>

      <div className="bg-white max-w-4xl rounded-lg p-8 md:p-10 shadow-lg mx-auto border border-[#fddc95] border-opacity-40">
        {/* Order and User Details */}
        <div className="mb-6">
          <h3 className="heading-font font-semibold text-xl md:text-2xl text-[#232222] mb-4">
            Order Summary
          </h3>
          <ul className="cursive-font text-[#232222]">
            <li>
              <strong className="cursive-font">Order ID:</strong> {_id}
            </li>
            <li>
              <strong>Payment ID:</strong> {paymentId}
            </li>
            <li className="capitalize">
              <strong>Payment Method:</strong> {paymentMethod}
            </li>
            <li>
              <strong>Placed At:</strong><span className="philosopher-font"> {new Date(placedAt).toLocaleString()}</span>
            </li>
            <li className="capitalize">
              <strong>Delivery Status:</strong>{" "}
              <span
                className={`${deliveryStatus === "processing"
                  ? "text-yellow-600"
                  : "text-green-600"
                  } font-medium`}
              >
                {deliveryStatus}
              </span>
            </li>
            <li>
              <strong>Total Amount:</strong><span className="philosopher-font"> {currencySymbol} {totalAmount}</span>
            </li>
          </ul>
        </div>

        {/* Products Table */}
        <div className="mt-6">
          <h3 className="heading-font font-semibold text-xl text-[#232222] mb-4">Products</h3>
          <div className="overflow-x-auto">
            <table className="table-auto w-full text-left text-[#232222] border-collapse border border-gray-300">
              <thead>
                <tr className="cursive-font bg-[#bc9d5a] text-white">
                  <th className="border px-4 py-2">Product Name</th>
                  <th className="border px-4 py-2 text-center">Quantity</th>
                  <th className="border px-4 py-2">Price</th>
                  <th className="border px-4 py-2">Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index} className="cursive-font hover:bg-[#f9f7f5]">
                    <td className="border px-4 py-2">{item.title}</td>
                    <td className="philosopher-font border px-4 py-2 text-center">{item.quantity}</td>
                    <td className="philosopher-font border px-4 py-2">₹ {item.price}</td>
                    <td className="philosopher-font border px-4 py-2">₹ {item.totalPrice}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr>
                  <td
                    className="cursive-font border px-4 py-2 font-semibold text-right"
                    colSpan={3}
                  >
                    Delivery Charge:
                  </td>
                  <td className="philosopher-font border px-4 py-2">₹ {DeliveryAmount}</td>
                </tr>
                <tr>
                  <td
                    className="cursive-font border px-4 py-2 font-semibold text-right"
                    colSpan={3}
                  >
                    Grand Total:
                  </td>
                  <td className="philosopher-font border px-4 py-2">₹ {TotalPayment}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        {/* Address Details */}
        {/* <div className="mt-6">
          <h3 className="heading-font font-semibold text-xl text-[#232222] mb-4">
            Shipping Address
          </h3>
          <p className="cursive-font text-[#232222] bg-[#f9f7f5] rounded-lg p-4 border border-[#eba385]">
            {address || "Address details not available."}
          </p>
        </div> */}
      </div>

      {/* Navigation Button */}
      <div className="text-center mt-8">
        <button
          onClick={goToOrders}
          className="heading-font bg-[#ccab65] text-white px-6 py-3 rounded-md text-lg shadow-lg hover:bg-[#d5a642] hover:scale-105 transition-transform duration-300"
        >
          Go to Orders
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
