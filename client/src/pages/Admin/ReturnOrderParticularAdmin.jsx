import { useContext, useEffect, useState } from 'react';
import { HiBars3BottomLeft } from 'react-icons/hi2';
import { FaEdit } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchOrderAdminById, updateRefundStatus, updateReturnStatus } from '../../actions/orderActions'; // You may need to create these actions
import { NotAdmin } from '../../components/Global/NotAdmin';
import { UnAuthorized } from '../../components/Global/UnAuthorized';
import { Loader } from '../../components/Global/Loader';
import { toast } from 'react-hot-toast';
import { CurrencyContext } from '../../context/CurrencyContext';

const ReturnOrderParticularAdmin = ({ toggleDrawer }) => {
  const { isLogin, user } = useSelector((state) => state.user);
  const { loading, orderAdminById, error, updateLoading } = useSelector((state) => state.order);
  const [loaderLoading, setLoaderLoading] = useState(false);
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isModalOpen, setModalOpen] = useState(false);
  const [returnStatus, setReturnStatus] = useState('');

  const [isRefundModalOpen, setRefundModalOpen] = useState(false);
  const [refundStatus, setRefundStatus] = useState('');

  //Currency Symbol Based On IP Address
  const { currencySymbol } = useContext(CurrencyContext);

  useEffect(() => {
    if (isLogin && user?.isAdmin) {
      dispatch(fetchOrderAdminById(orderId)); // Fetch specific return order by ID
    }
  }, [dispatch, isLogin, user, orderId]);

  useEffect(() => {
    console.log("Fetched return order:", orderAdminById); // Debugging
    if (orderAdminById) {
      setReturnStatus(orderAdminById.returnStatus);
    }
  }, [orderAdminById]);

  const handleUpdateReturnStatus = async () => {
    setLoaderLoading(true);
    try {
      if (!returnStatus) {
        toast.error('Please select a valid return status.');
        return;
      }

      const updatedReturnOrder = { returnStatus };
      await dispatch(updateReturnStatus(orderId, updatedReturnOrder));
      
      dispatch(fetchOrderAdminById(orderId)); // Refresh return order details
      setLoaderLoading(false);
      //navigate('/admin/return-orders')
      setModalOpen(false);
      toast.success('Return status updated successfully.');
    } catch (err) {
      console.error('Error updating return status:', err);
      toast.error('Failed to update return status. Please try again.');
      setLoaderLoading(false);
    }
  };

  const handleUpdateRefundStatus = async () => {
    if (!orderAdminById?._id || !refundStatus) {
      console.error("Invalid order ID or refund status.");
      return;
    }

    setLoaderLoading(true);
  
    try {
      // Dispatch the action to update refund status
      await dispatch(updateRefundStatus(orderAdminById._id, refundStatus));
  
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

  if (loaderLoading || loading || updateLoading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  if (!isLogin) return <UnAuthorized />;
  if (isLogin && !user?.isAdmin) return <NotAdmin />;
  if (loading || updateLoading) return <Loader />;
  if (error) return <div className="text-red-500 text-center mt-10">{error}</div>;

  return (
    <div className="min-h-screen bg-[#f9f7f5] flex flex-col items-center py-6 pt-44">
      {/* Drawer Toggle Button */}
      <button
        className="absolute top-4 left-4 text-gray-700 hover:text-gray-900 focus:outline-none"
        onClick={toggleDrawer(true)}
      >
        <HiBars3BottomLeft size={35} />
      </button>

      {orderAdminById ? (
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-lg overflow-hidden mt-8">
          <div className="bg-transparent text-black p-6 text-center">
            <h1 className="heading-font text-3xl font-semibold">Return Order Details</h1>
          </div>
          <div className="cursive-font p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <span className="font-bold text-gray-700">Order ID: </span>
              <span>{orderAdminById._id}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Customer Name: </span>
              <span>{orderAdminById.userId.firstName} {orderAdminById.userId.lastName}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Email: </span>
              <span>{orderAdminById.userId.email}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Total Amount: </span>
              <span className="philosopher-font">{currencySymbol} {orderAdminById.totalAmount.toFixed(2)}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Return Status: </span>
              <span
                className={`px-2 py-1 rounded ${orderAdminById.returnStatus === 'approved'
                  ? 'bg-green-100 text-green-600'
                  : orderAdminById.returnStatus === 'rejected'
                  ? 'bg-red-100 text-red-600'
                  : 'bg-yellow-100 text-yellow-600'
                }`}
              >
                {orderAdminById.returnStatus}
              </span>
              {orderAdminById.returnStatus === 'pending' && (
              <button
                className="ml-2 text-gray-500 hover:text-gray-700"
                onClick={() => setModalOpen(true)}
              >
                <FaEdit />
              </button>
              )}
            </div>
            <div>
              <span className="font-bold text-gray-700">Refund Status: </span>
              <span
                className={`px-2 py-1 rounded ${orderAdminById.refundStatus === 'processed'
                  ? 'bg-green-100 text-green-600'
                  : orderAdminById.refundStatus === 'failed'
                  ? 'bg-red-100 text-red-600'
                  : 'bg-yellow-100 text-yellow-600'
                }`}
              >
                {orderAdminById.refundStatus}
              </span>
              {orderAdminById.refundStatus === 'pending' && (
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
                        <p className="font-medium text-gray-800">{item.title}</p>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                      </div>
                    </div>
                    <div className="text-gray-700 font-semibold">{currencySymbol}{item.totalPrice.toFixed(2)}</div>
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
                className={`px-2 py-1 rounded ${orderAdminById.isPaymentDone
                  ? 'bg-green-100 text-green-600'
                  : 'bg-red-100 text-red-600'
                }`}
              >
                {orderAdminById.isPaymentDone ? 'Completed' : 'Pending'}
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
        <div className="cursive-font text-center text-gray-600 mt-10">No return order details found.</div>
      )}

      {/* Modal for Editing Return Status */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gradient-to-br from-[#f9f7f5] to-[#fdf8f6] w-full max-w-md p-6 rounded-lg shadow-2xl border border-[#b87253] relative">
            <div className="flex justify-center mb-4">
              <FaEdit className="text-[#b87253] text-4xl" />
            </div>
            <h2 className="heading-font text-lg font-semibold text-[#232222] mb-4 text-center">
              Edit Return Status
            </h2>
            <select
              className="cursive-font w-full p-3 border border-[#b87253] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b87253]"
              value={returnStatus}
              onChange={(e) => setReturnStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
            <div className="heading-font flex justify-end space-x-4 mt-6">
              <button
                className="bg-transparent text-[#232222] px-4 py-2 rounded-lg shadow hover:bg-[#b87253] hover:text-white transition focus:outline-none"
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
              <button
                className="bg-[#EAE3D4] text-[#232222] px-4 py-2 rounded-lg shadow hover:bg-[#b87253] hover:text-white transition focus:outline-none"
                onClick={handleUpdateReturnStatus}
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal for Editing Return Status */}
      {isRefundModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gradient-to-br from-[#f9f7f5] to-[#fdf8f6] w-full max-w-md p-6 rounded-lg shadow-2xl border border-[#b87253] relative">
            <div className="flex justify-center mb-4">
              <FaEdit className="text-[#b87253] text-4xl" />
            </div>
            <h2 className="heading-font text-lg font-semibold text-[#232222] mb-4 text-center">
              Edit Refund Status
            </h2>
            <select
              className="cursive-font w-full p-3 border border-[#b87253] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b87253]"
              value={refundStatus}
              onChange={(e) => setRefundStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="processed">Processed</option>
              <option value="failed">Failed</option>
            </select>
            <div className="heading-font flex justify-end space-x-4 mt-6">
              <button
                className="bg-transparent text-[#232222] px-4 py-2 rounded-lg shadow hover:bg-[#b87253] hover:text-white transition focus:outline-none"
                onClick={() => setRefundModalOpen(false)}
              >
                Close
              </button>
              <button
                className="bg-[#EAE3D4] text-[#232222] px-4 py-2 rounded-lg shadow hover:bg-[#b87253] hover:text-white transition focus:outline-none"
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

export default ReturnOrderParticularAdmin;
