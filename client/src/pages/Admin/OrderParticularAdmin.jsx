import { useContext, useEffect, useState } from 'react';
import { HiBars3BottomLeft } from 'react-icons/hi2';
import { FaEdit } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchOrderAdminById, updateOrderStatus } from '../../actions/orderActions';
import { NotAdmin } from '../../components/Global/NotAdmin';
import { UnAuthorized } from '../../components/Global/UnAuthorized';
import { Loader } from '../../components/Global/Loader';
import { toast } from 'react-hot-toast';
import { CurrencyContext } from '../../context/CurrencyContext';

const OrderParticularAdmin = ({ toggleDrawer }) => {
  const { isLogin, user } = useSelector((state) => state.user);
  const { loading, orderAdminById, error, updateLoading } = useSelector((state) => state.order);
  const [loaderLoading, setLoaderLoading] = useState(false);
  const { orderId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [isModalOpen, setModalOpen] = useState(false);
  const [deliveryStatus, setDeliveryStatus] = useState('');
  const [estimatedDeliveryDate, setEstimatedDeliveryDate] = useState('');

  //Currency Symbol Based On IP Address
  const { currencySymbol } = useContext(CurrencyContext);

  useEffect(() => {
    if (isLogin && user?.isAdmin) {
      dispatch(fetchOrderAdminById(orderId));
    }
  }, [dispatch, isLogin, user, orderId]);

  useEffect(() => {
    if (orderAdminById) {
      setDeliveryStatus(orderAdminById.deliveryStatus);
      setEstimatedDeliveryDate(orderAdminById.estimatedDeliveryDate || '');
    }
  }, [orderAdminById]);

  const handleUpdateStatus = async () => {
    try {
      setLoaderLoading(true);
      if (!deliveryStatus) {
        toast.error('Please select a valid delivery status.');
        return;
      }

      if (!estimatedDeliveryDate) {
        toast.error('Please provide an estimated delivery date.');
        return;
      }

      const updatedOrder = { deliveryStatus, estimatedDeliveryDate };
      await dispatch(updateOrderStatus(orderId, updatedOrder));

      dispatch(fetchOrderAdminById(orderId));
      setModalOpen(false);
      toast.success('Delivery status updated successfully.');
      setLoaderLoading(false);
      navigate('/admin/orders');
    } catch (err) {
      console.error('Error updating delivery status:', err);
      toast.error('Failed to update delivery status. Please try again.');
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

  console.log(orderAdminById);


  return (
    <div className="min-h-screen bg-[#f9f7f5] flex flex-col items-center py-6 pt-36">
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
            <h1 className="heading-font text-3xl font-semibold">Order Details</h1>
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
              <span className="philosopher-font">{currencySymbol} {orderAdminById.totalAmountAfterDelivery.toFixed(2)}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Address: </span>
              <span>{orderAdminById.address.address || 'N/A'}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Phone Number: </span>
              <span>{orderAdminById.address.mobileNo || 'N/A'}</span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Order Status: </span>
              <span
                className={`px-2 py-1 rounded ${orderAdminById.orderStatus === 'delivered'
                  ? 'bg-green-100 text-green-600'
                  : 'bg-yellow-100 text-yellow-600'
                  }`}
              >
                {orderAdminById.orderStatus}
              </span>
            </div>
            <div>
              <span className="font-bold text-gray-700">Delivery Status: </span>
              <span
                className={`px-2 py-1 rounded uppercase ${orderAdminById.deliveryStatus === 'out for delivery'
                  ? 'bg-blue-100 text-blue-600'
                  : 'bg-gray-100 text-gray-600'
                  }`}
              >
                {orderAdminById.deliveryStatus}
              </span>
              {/* {orderAdminById.deliveryStatus != 'cancelled' || orderAdminById.deliveryStatus != 'delivered' || orderAdminById.deliveryStatus != 'returned' && ( */}

              {!['cancelled', 'returned'].includes(orderAdminById.deliveryStatus) && (
                <button
                  className="ml-2 text-gray-500 hover:text-gray-700"
                  onClick={() => setModalOpen(true)}
                >
                  <FaEdit />
                </button>
              )}

            </div>
            <div>
              <span className="font-bold text-gray-700">Estimated Delivery Date: </span>
              <span>
                {orderAdminById.estimatedDeliveryDate
                  ? new Date(orderAdminById.estimatedDeliveryDate).toLocaleDateString('en-GB')
                  : 'N/A'}
              </span>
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
                        {/* <p className="text-sm text-gray-600">Weight: {item.weight}, Purity: {item.purity}, Size: {item.size}</p> */}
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
            <div>
              <span className="font-bold text-gray-700">Placed At: </span>
              <span className="philosopher-font">
                {new Date(orderAdminById.placedAt).toLocaleString('en-IN', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                  hour12: true,
                })}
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
        <div className="cursive-font text-center text-gray-600 mt-10">No order details found.</div>
      )}

      {/* Modal for Editing Delivery Status */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-gradient-to-br from-[#f9f7f5] to-[#fdf8f6] w-full max-w-md p-6 rounded-lg shadow-2xl border border-[#b87253] relative">
            <div className="flex justify-center mb-4">
              <FaEdit className="text-[#b87253] text-4xl" />
            </div>
            <h2 className="heading-font text-lg font-semibold text-[#232222] mb-4 text-center">
              Edit Delivery Status
            </h2>
            <select
              className="cursive-font w-full p-3 border border-[#b87253] rounded-md focus:outline-none focus:ring-2 focus:ring-[#b87253]"
              value={deliveryStatus}
              onChange={(e) => setDeliveryStatus(e.target.value)}
            >
              <option value="processing">Processing</option>
              <option value="out for delivery">Out for Delivery</option>
              <option value="delivered">Delivered</option>
            </select>
            <label className="block text-sm font-medium text-gray-700 mt-4">Estimated Delivery Date:</label>
            <input
              type="date"
              className="cursive-font w-full p-3 border border-[#b87253] rounded-md focus:outline-none"
              value={estimatedDeliveryDate}
              onChange={(e) => setEstimatedDeliveryDate(e.target.value)}
            />
            <div className="heading-font flex justify-end space-x-4 mt-6">
              <button
                className="bg-transparent text-[#232222] px-4 py-2 rounded-lg shadow hover:bg-[#b87253] hover:text-white transition focus:outline-none"
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
              <button
                className="bg-[#EAE3D4] text-[#232222] px-4 py-2 rounded-lg shadow hover:bg-[#b87253] hover:text-white transition focus:outline-none"
                onClick={handleUpdateStatus}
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

export default OrderParticularAdmin;
