import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { RxCross2 } from "react-icons/rx";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { getWishlist, removeFromWishlist } from "../../actions/wishlistActions";
import { getCart, updateCart } from "../../actions/cartActions";
import { setShowLoginModalTrue } from "../../slices/userSlice";
import { Loader } from "../../components/Global/Loader";
import { toast } from "react-hot-toast";
import { ClientIPContext } from "../../context/ClientIPContext";
import { CurrencyContext } from "../../context/CurrencyContext";

export const Wishlist = () => {
  const dispatch = useDispatch();
  const { wishlistItems } = useSelector((state) => state.wishlist);
  const { cartItems } = useSelector((state) => state.cart); // Get cart items from Redux
  const [loading, setLoading] = useState(true);
  const { isLogin } = useSelector((state) => state.user);
  const token = localStorage.getItem("token");

  const clientIP = useContext(ClientIPContext);

  //Currency Symbol Based On IP Address
  const { currencySymbol } = useContext(CurrencyContext);

  useEffect(() => {
    if (isLogin) {
      const fetchWishlist = async () => {
        setLoading(true);
        await dispatch(getWishlist(clientIP));
        await dispatch(getCart(clientIP));
        setLoading(false);
      };
      fetchWishlist();
    }
  }, [dispatch, isLogin]);

  // const handleWishlistItemRemove = async (productId) => {
  //   try {
  //     await dispatch(removeFromWishlist(productId));
  //     await dispatch(getWishlist(clientIP));
  //   } catch (error) {
  //     console.error("Failed to remove item from wishlist:", error);
  //   }
  // };

  const handleWishlistItemRemove = async (productId) => {
    if (!productId) {
      // console.warn("Product ID is missing or invalid.");
      return;
    }

    try {
      await dispatch(removeFromWishlist(productId));
      await dispatch(getWishlist(clientIP));
    } catch (error) {
      console.error("Failed to remove item from wishlist:", error);
    }
  };

  const handleMoveToBag = async (product) => {
    try {
      const { _id: productId, size, weight, purity } = product;
      const normalizedSize = Array.isArray(size) ? size[0] : size;
      const normalizedWeight = Array.isArray(weight) ? weight[0] : weight;
      const normalizedPurity = Array.isArray(purity) ? purity[0] : purity;

      // Assuming quantity is always 1 when moving to bag
      await dispatch(
        updateCart(
          productId,
          1,
          normalizedSize,
          normalizedWeight,
          normalizedPurity
        )
      );
      toast.success("Product moved to bag successfully!");
      // Optionally, remove item from wishlist after adding to cart
      await dispatch(removeFromWishlist(productId));
      dispatch(getWishlist(clientIP));
    } catch (error) {
      console.error("Failed to move product to bag:", error);
    }
  };

  if (!isLogin) {
    const handleOpenLoginModal = () => {
      dispatch(setShowLoginModalTrue());
    };

    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-transparent pt-28">
        <img
          src="/assets/Wishlist/login-logo.webp"
          alt="Login Prompt"
          className="max-w-xs md:max-w-md w-44"
        />
        <p className="cursive-font text-lg font-medium text-[#232222] mb-5">
          Please login to view your Wishlist
        </p>
        <button
          onClick={handleOpenLoginModal}
          className="bg-[#c8886c] text-white hover:bg-[#b87253] px-6 py-2 rounded shadow"
        >
          Login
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
    <div className="min-h-screen bg-gray-50 md:pt-40 pt-24">
      <div className="flex flex-col items-center">
        <p className="heading-font text-center text-3xl md:text-4xl font-semibold mb-0 mt-10">
          Your Wishlist
        </p>
        <div className="min-h-44 w-full md:px-10 px-5 py-5">
          {wishlistItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center">
              <MdOutlineFavoriteBorder
                size={48}
                className="text-[#b87253] mb-2"
              />
              <p className="heading-font text-lg text-[#b87253]">
                Your Wishlist is currently empty.
              </p>
            </div>
          ) : (
            <div className="grid xl:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
              {wishlistItems
                .filter((item) => item?.product) // Ensure item and product exist
                .map((item) => {
                  const isInCart = cartItems.some(
                    (cartItem) => cartItem.productId === item.product._id
                  );

                  return (
                    <div
                      key={item.product._id}
                      className="flex flex-col items-center p-6 bg-transparent border border-[#eba385] shadow-lg rounded-xl transform transition-transform hover:scale-105 hover:shadow-2xl"
                    >
                      {/* Remove Icon */}
                      <button
                        onClick={() =>
                          handleWishlistItemRemove(item.product._id)
                        }
                        className="self-end text-[#b87253] hover:text-[#232222] transition-colors"
                      >
                        <RxCross2 size={20} />
                      </button>

                      {/* Product Image */}
                      <div className="w-full flex justify-center">
                        <div className="md:w-48 md:h-48 w-40 h-40 overflow-hidden rounded-lg border border-gray-200">
                          <img
                            className="w-full h-full object-cover"
                            src={
                              item.product.img1 ||
                              "https://via.placeholder.com/150"
                            }
                            alt={item.product.title || "Product Image"}
                          />
                        </div>
                      </div>

                      {/* Product Details */}
                      <div className="w-full flex flex-col justify-center items-center mt-4">
                        <h2 className="cursive-font md:text-lg text-base font-medium text-[#232222] text-center">
                          {item.product.title || "Product Title"}
                        </h2>
                        <p className="philosopher-font text-[#b87253] font-medium">
                          ₹{item.product.totalPrice || "N/A"}
                        </p>
                      </div>

                      {/* Conditionally Render Button or Message */}
                      {isInCart ? (
                        <p className="cursive-font text-[#b87253] font-medium mt-4">
                          The product is already in Bag.
                        </p>
                      ) : (
                        <button
                          onClick={() => handleMoveToBag(item.product)}
                          className="cursive-font mt-4 bg-[#EAE3D4] text-[#232222] font-medium text-sm border border-[#f5c45b] px-10 py-2 rounded-lg transition-colors hover:bg-[#be6742] hover:text-white"
                        >
                          Move to Bag
                        </button>
                      )}
                    </div>
                  );
                })}
            </div>
          )}
        </div>
        <Link
          to="/shop"
          className="bg-[#EAE3D4] text-[#232222] font-semibold mt-4 text-sm border border-[#eba385] hover:bg-[#b87253] hover:text-white px-12 py-2 rounded shadow"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};
