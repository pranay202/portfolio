import { useContext, useEffect, useState } from "react";
import { HiBars3BottomLeft } from "react-icons/hi2";
import { FaEdit } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { fetchOrderAdminById } from "../../actions/orderActions";
import { NotAdmin } from "../../components/Global/NotAdmin";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { Loader } from "../../components/Global/Loader";
import { toast } from "react-hot-toast";
import { CurrencyContext } from "../../context/CurrencyContext";
import { updateCancelledRefundStatus } from "../../actions/dashboardActions";

const CancelledOrderParticularAdmin = ({ toggleDrawer }) => {
  const { isLogin, user } = useSelector((state) => state.user);
  const { loading, orderAdminById, error } = useSelector(
    (state) => state.order
  );
  const { updateLoading } = useSelector((state) => state.dashboard);
  const [loaderLoading, setLoaderLoading] = useState(false);
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isRefundModalOpen, setRefundModalOpen] = useState(false);
  const [refundStatus, setRefundStatus] = useState("");
  const { currencySymbol } = useContext(CurrencyContext);

  useEffect(() => {
    if (isLogin && user?.isAdmin) {
      dispatch(fetchOrderAdminById(orderId));
    }
  }, [dispatch, isLogin, user, orderId]);

  useEffect(() => {
    if (orderAdminById) {
      setRefundStatus(orderAdminById.refundStatus);
    }
  }, [orderAdminById]);

  const handleUpdateRefundStatus = async () => {
      if (!orderAdminById?._id || !refundStatus) {
        console.error("Invalid order ID or refund status.");
        return;
      }
  
      setLoaderLoading(true);
    
      try {
        // Dispatch the action to update refund status
        await dispatch(updateCancelledRefundStatus(orderAdminById._id, refundStatus));
    
        // Refetch the order details after updating refund status
        dispatch(fetchOrderAdminById(orderAdminById._id));
    
        setRefundModalOpen(false);
        toast.success('Refund status updated successfully.');
        setLoaderLoading(false);
      } catch (err) {
        console.error('Error updating refund status:', err);
        toast.error('Failed to update refund status. Please try again.');
        setLoaderLoading(false);
      }
    }; 

  if (loaderLoading || updateLoading ) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  }

//   if (loaderLoading || loading ) return <Loader />;
  if (!isLogin) return <UnAuthorized />;
  if (isLogin && !user?.isAdmin) return <NotAdmin />;
  if (error)
    return <div className="text-red-500 text-center mt-10">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center py-6 pt-44">
      <button
        className="absolute top-4 left-4 text-gray-700"
        onClick={toggleDrawer(true)}
      >
        <HiBars3BottomLeft size={35} />
      </button>
      {orderAdminById ? (
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg overflow-hidden mt-8">
          <div className="bg-transparent text-black p-6 text-center">
            <h1 className="heading-font text-3xl font-semibold">
              Return Order Details
            </h1>
          </div>
          <div className="cursive-font p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="font-bold text-gray-700">Order ID: </span>
              <span>{orderAdminById._id}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Customer Name: </span>
              <span>
                {orderAdminById.userId.firstName}{" "}
                {orderAdminById.userId.lastName}
              </span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Email: </span>
              <span>{orderAdminById.userId.email}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Total Amount: </span>
              <span className="philosopher-font">
                {currencySymbol} {orderAdminById.totalAmount.toFixed(2)}
              </span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Order Status: </span>
              <span className="text-red-600 uppercase">
                {orderAdminById.orderStatus}
              </span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Refund Status: </span>
              <span
                className={`uppercase px-2 py-1 rounded ${
                  orderAdminById.refundStatus === "processed"
                    ? "bg-green-100 text-green-600"
                    : orderAdminById.refundStatus === "failed"
                    ? "bg-red-100 text-red-600"
                    : "bg-yellow-100 text-yellow-600"
                }`}
              >
                {orderAdminById.refundStatus}
              </span>
              {orderAdminById.refundStatus === "pending" && (
                <button
                  className="ml-2 text-gray-500 hover:text-gray-700"
                  onClick={() => setRefundModalOpen(true)}
                >
                  <FaEdit />
                </button>
              )}
            </div>
            <div className="col-span-full">
              <h2 className="font-bold text-gray-700 mb-2">Products:</h2>
              <ul className="space-y-4">
                {orderAdminById.items.map((item) => (
                  <li
                    key={item._id}
                    className="flex justify-between items-center p-4 bg-gray-50 border rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div>
                        <p className="font-medium text-gray-800">
                          {item.title}
                        </p>
                        <p className="text-sm text-gray-600">
                          Quantity: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <div className="text-gray-700 font-semibold">
                      {currencySymbol}
                      {item.totalPrice.toFixed(2)}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <span className="font-bold text-gray-700">Payment Method: </span>
              <span>{orderAdminById.paymentMethod}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Payment Status: </span>
              <span
                className={`px-2 py-1 rounded ${
                  orderAdminById.isPaymentDone
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {orderAdminById.isPaymentDone ? "Completed" : "Pending"}
              </span>
            </div>
          </div>

          {/* Close Button */}
          <div className="p-6 text-right">
            <button
              className="heading-font bg-transparent border border-gray-500 text-black px-8 py-2 rounded-md shadow-lg hover:bg-red-100 focus:outline-none"
              onClick={() => navigate(-1)}
            >
              Close
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-600 mt-10">
          No order details found.
        </div>
      )}
      {isRefundModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg">
            <h2 className="text-lg font-semibold mb-4 text-center">
              Edit Refund Status
            </h2>
            <select
              className="w-full p-3 border rounded-md"
              value={refundStatus}
              onChange={(e) => setRefundStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="processed">Processed</option>
              <option value="failed">Failed</option>
            </select>
            <div className="flex justify-end space-x-4 mt-6">
              <button
                className="bg-gray-300 px-4 py-2 rounded-lg"
                onClick={() => setRefundModalOpen(false)}
              >
                Close
              </button>
              <button
                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                onClick={handleUpdateRefundStatus}
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CancelledOrderParticularAdmin;
