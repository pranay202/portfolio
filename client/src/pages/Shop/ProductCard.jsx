import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router";
import {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} from "../../actions/wishlistActions";
import { setShowLoginModalTrue } from "../../slices/userSlice";

import { ClientIPContext } from "../../context/ClientIPContext";
import { CurrencyContext } from "../../context/CurrencyContext";

export const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { wishlistItems = [] } = useSelector((state) => state.wishlist);
  const [isInWishlist, setIsInWishlist] = useState(false);
  //const [currencySymbol, setCurrencySymbol] = useState('₹');
  const { productID } = useParams();
  const { isLogin } = useSelector((state) => state.user);

  const clientIP = useContext(ClientIPContext);

  const token = localStorage.getItem("token");

  const { currencySymbol } = useContext(CurrencyContext);

  const [currentImage, setCurrentImage] = useState(0);
  const [intervalId, setIntervalId] = useState(null); // Store interval ID to clear it
  const [imageCache, setImageCache] = useState({});

  // Get all available images (remove undefined/null images)
  const images = [
    product.img1,
    product.img2,
    product.img3,
    product.img4,
    product.img5,
  ].filter(Boolean);

  useEffect(() => {
    if (isLogin) {
      dispatch(getWishlist(clientIP));
    }
  }, [dispatch, isLogin]);

  useEffect(() => {
    if (isLogin) {
      setIsInWishlist(
        wishlistItems.some(
          (item) => item.product && item.product._id === product._id
        )
      );
    }
  }, [wishlistItems, product._id, isLogin]);

  // Cache images once loaded
  useEffect(() => {
    images.forEach((img) => {
      const imgObj = new Image();
      imgObj.src = img;
      imgObj.onload = () => {
        setImageCache((prev) => ({ ...prev, [img]: true }));
      };
    });
  }, [images]);

  const toggleWishlist = (e) => {
    e.preventDefault();

    if (!isLogin) {
      dispatch(setShowLoginModalTrue());
      return;
    }

    if (isInWishlist) {
      dispatch(removeFromWishlist(product._id)).then(() => {
        setIsInWishlist(false);
      });
    } else {
      dispatch(addToWishlist(product._id)).then(() => {
        setIsInWishlist(true);
      });
    }
  };

  const formatPrice = (price) => {
    if (!price) return "0";
    return Math.round(price).toLocaleString();
  };

  // Change image on hover
  const handleMouseEnter = () => {
    if (intervalId) clearInterval(intervalId); // Clear existing interval if any

    let index = 0;
    const newIntervalId = setInterval(() => {
      setCurrentImage(index);
      index = (index + 1) % images.length; // Loop through available images
    }, 800); // Change every 800ms

    setIntervalId(newIntervalId); // Save new interval ID to clear it later
  };

  // Stop the interval when mouse leaves
  const handleMouseLeave = () => {
    if (intervalId) clearInterval(intervalId);
    setCurrentImage(0); // Reset to the first image
  };

  return (
    <Link
      to={`/shop/product/${product._id}`}
      className="product-card relative sm:w-[18em] md:w-[17em] lg:w-[20em] w-[10em] rounded-md overflow-hidden my-5 transition-all duration-300 transform hover:shadow-lg hover:bg-opacity-20"
      style={{
        transition: "all 0.3s ease",
        backgroundColor: "transparent",
        borderRadius: "4px",
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave} // Reset when mouse leaves
    >
      <div className="relative">
        {product.popular && (
          <div className="absolute top-0 left-0 bg-gradient-to-r from-red-800 to-red-400 text-white sm:text-sm text-[10px] font-bold px-3 py-1 rounded-br-lg shadow-md z-10">
            Expert's Choice
          </div>
        )}

        <div className="relative">
          <img
            className="md:w-[17em] md:h-[16em] lg:w-[20em] lg:h-[19em] sm:w-[18em] sm:h-[16em] w-[10em] h-[10em] rounded-md object-cover"
            src={images[currentImage]}
            alt={product.title}
          />

          {product.stock === 0 ? (
            <div className="cursive-font absolute bottom-0 left-0 w-full bg-[#EAF3FA] text-[#305F72] md:text-sm text-xs font-bold text-center md:py-2 py-1">
              Sold Out
            </div>
          ) : product.stock === 1 ? (
            <div className="cursive-font absolute bottom-0 left-0 w-full bg-[#EAF3FA] text-[#305F72] md:text-sm text-xs font-bold text-center md:py-2 py-1">
              Only 1 Left in Stock!
            </div>
          ) : null}
        </div>

        <button
          className="wishlist-icon absolute top-2 right-2 opacity-0 transition-opacity duration-300 hover:opacity-100"
          aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
          onClick={toggleWishlist}
          style={{ zIndex: 10 }}
        >
          <FaHeart
            size={24}
            className={
              token
                ? isInWishlist
                  ? "text-orange"
                  : "text-white"
                : "text-white"
            }
          />
        </button>
      </div>

      <div className="px-2 py-2 md:px-6 md:py-4">
        <div className="para-font text-color font-extrabold text-lg md:text-xl mb-1 overflow-hidden whitespace-nowrap text-ellipsis max-w-sm">
          {product.title}
        </div>

        <p className="philosopher-font text-gray-900 text-sm sm:text-lg">
          {product.stock !== 0 ? (
            <>
              {currencySymbol} {formatPrice(product.totalPrice)}
            </>
          ) : (
            ""
          )}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
