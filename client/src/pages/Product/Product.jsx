import { FaPlus, FaMinus, FaHeart, FaWhatsapp } from "react-icons/fa";
import { TbHeartPlus } from "react-icons/tb";
import { MdShare } from "react-icons/md";
import { useContext, useEffect, useState } from "react";
import { ProductCarousal } from "./ProductCarousal";
import { useDispatch, useSelector } from "react-redux";
import { getProduct } from "../../actions/productActions";
import {
  addToWishlist,
  removeFromWishlist,
  getWishlist,
} from "../../actions/wishlistActions";
import { updateCart } from "../../actions/cartActions";
import { Loader } from "../../components/Global/Loader";
import { useParams } from "react-router";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { ClientIPContext } from "../../context/ClientIPContext";

import {
  Button,
  Dialog,
  DialogContent,
  IconButton,
  Typography,
} from "@mui/material";
// import { MdShare } from 'react-icons/md';
import { FaTimes } from "react-icons/fa";
import ImageZoomModal from "./ImageZoomModal";
import ProductTabs from "./ProductTabs";
import HelpSection from "./HelpSection";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import { ProductCard } from "../Shop/ProductCard";
import { CurrencyContext } from "../../context/CurrencyContext";
import { getProductSuccess } from "../../slices/productSlice";

export const Product = () => {
  const { loading, product, error } = useSelector((state) => state.product);
  const { wishlistItems = [] } = useSelector((state) => state.wishlist);
  const { cartItems = [] } = useSelector((state) => state.cart) || {};
  const dispatch = useDispatch();
  const { productID } = useParams();

  const clientIP = useContext(ClientIPContext);

  const { currencySymbol } = useContext(CurrencyContext);

  const [qty, setQty] = useState(1);
  const [isInWishlist, setIsInWishlist] = useState(false);

  const sizes = product?.size || [];
  const weights = product?.weight || [];
  const purities = product?.purity || [];

  // States for Zoom Functionality
  const [isZoomVisible, setIsZoomVisible] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const [currentImage, setCurrentImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState(sizes[0] || ""); // Default to the first size or empty
  const [selectedWeight, setSelectedWeight] = useState(weights[0] || ""); // Default to the first weight or empty
  const [selectedPurity, setSelectedPurity] = useState(purities[0] || "");
  const [open, setOpen] = useState(false);

  const size = selectedSize;
  const weight = selectedWeight;
  const purity = selectedPurity;

  useEffect(() => {
    if (sizes.length > 0) setSelectedSize(sizes[0]);
    if (weights.length > 0) setSelectedWeight(weights[0]);
    if (purities.length > 0) setSelectedPurity(purities[0]);
  }, [product]); // Runs when `product` changes

  //Getting Login Token from Localstorage
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (productID) {
      // const cachedProduct = localStorage.getItem(`product_${productID}`);

      // if (cachedProduct) {
      //     dispatch(getProductSuccess(JSON.parse(cachedProduct))); // Load cached data
      // } else {
      dispatch(getProduct(productID, clientIP)); // Fetch from API if not cached
      // }

      dispatch(getWishlist(clientIP)); // Fetch wishlist separately
    }
  }, [dispatch, productID, clientIP]);

  useEffect(() => {
    setIsInWishlist(
      wishlistItems.some(
        (item) => item.product && item.product._id === productID
      )
    );
  }, [wishlistItems, productID]);

  useEffect(() => {
    if (product?.img1) {
      setCurrentImage(product.img1);
    }
  }, [product]);

  const handleImageClick = () => {
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const addToCart = () => {
    // if (!size) {
    //   alert('Please select a size.');
    //   return;
    // }
    // if (!weight) {
    //   alert('Please select a weight.');
    //   return;
    // }
    // if (!purity) {
    //   alert('Please select a purity.');
    //   return;
    // }

    dispatch(updateCart(productID, qty, size, weight, purity));
    console.log(`Added ${qty} of ${product?.title} to cart`);
  };

  const formatPrice = (price) => {
    if (!price) return "0";
    return Math.round(price).toLocaleString();
  };

  const handleQtyIncre = () => {
    if (qty < product?.stock) {
      setQty((prevQty) => prevQty + 1);
    }
  };

  const handleQtyDecre = () => {
    setQty((prevQty) => (prevQty > 1 ? prevQty - 1 : 1));
  };

  const toggleWishlist = () => {
    if (isInWishlist) {
      dispatch(removeFromWishlist(productID)).then(() => {
        setIsInWishlist(false);
      });
    } else {
      dispatch(addToWishlist(productID)).then(() => {
        setIsInWishlist(true);
      });
    }
  };

  const productUrl = window.location.href;

  const copyToClipboard = () => {
    const productUrl = window.location.href;
    navigator.clipboard
      .writeText(productUrl)
      .then(() => {
        toast.success("Link is Copied, you can share it now");
      })
      .catch((err) => {
        console.error("Failed to copy: ", err);
      });

    setOpen(false);
  };

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleWhatsApp = () => {
    const message = `Hello, I have a query about the product ${product?.title}.`;
    const phoneNumber = "919591791000";
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  // Handlers for Zoom Functionality
  const handleMouseEnter = () => {
    setIsZoomVisible(true);
  };

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoomPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setIsZoomVisible(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen mt-36">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center min-h-screen mt-36">
        <p className="text-red-500">Error: {error.message}</p>
      </div>
    );
  }

  //console.log(product);

  return (
    <div className="min-h-screen md:pt-[10rem] pt-28 px-4 md:px-0">
      <div>
        <Breadcrumb />
      </div>
      <div className="grid md:grid-cols-[2fr_3fr] grid-cols-1 md:gap-10 gap-3 mb-10">
        {/* Carousel Section - 40% of the screen */}
        <div className="md:p-14 md:pt-8 md:px-20 pt-8 px-5 flex flex-col items-center relative">
          <div
            className="w-full flex justify-center relative"
            onMouseEnter={handleMouseEnter}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleImageClick}
          >
            {product?.img1 ? (
              <ProductCarousal
                imgs={[
                  product.img1,
                  product.img2,
                  product.img3,
                  product.img4,
                  product.img5,
                ].filter(Boolean)}
                setCurrentImage={setCurrentImage}
                onArrowClick={(e) => e.stopPropagation()} // Pass a prop to stop propagation for arrow clicks
              />
            ) : (
              <div className="w-full h-64 bg-gray-200 flex items-center justify-center">
                <p>No images available</p>
              </div>
            )}
          </div>

          {/* Zoomed Image */}
          {isZoomVisible && currentImage && (
            <div
              style={{
                zIndex: "100",
                position: "absolute",
                left: "125%",
                top: "4%",
                width: "100%",
                maxWidth: "1000px",
                height: "100%",
                maxHeight: "500px",
              }}
              className="zoom-container"
            >
              <div
                className="w-full h-full border border-gray-300 rounded-lg overflow-hidden bg-no-repeat bg-center"
                style={{
                  backgroundImage: `url(${currentImage})`,
                  backgroundSize: "300%",
                  backgroundPosition: `${zoomPosition.x}% ${zoomPosition.y}%`,
                }}
              ></div>
            </div>
          )}

          {/* Full-Screen Image Modal */}
          {isModalOpen && (
            <ImageZoomModal image={currentImage} onClose={handleModalClose} />
          )}
        </div>

        {/* Product Details - 60% of the screen */}
        <div className="md:pl-3 md:px-0 px-6 md:pt-8 product-bg border-l">
          <div className="flex items-center justify-between">
            <div className="flex">
              <p className="heading-font text-3xl md:text-[1.8rem] product_text-color">
                {product?.title}
              </p>
              {/* <div className="inline-block px-1 py-1 mt-1 mb-2 ml-2 text-[8px] sm:text-xs font-semibold product_text-color bg-gray-100 rounded uppercase">
                SUSTAINABLE {product?.title}
              </div> */}
            </div>
            <div className="flex items-center mr-4 sm:mr-20">
              <button
                aria-label="Share this product"
                className="text-gray-600"
                onClick={handleClickOpen}
              >
                <MdShare size={25} />
              </button>
            </div>
          </div>

          {/* Dropdown Dialog */}
          <Dialog open={open} onClose={handleClose} fullWidth>
            <DialogContent>
              <div className="flex justify-between items-center mb-4">
                <Typography variant="h6" className="font-semibold">
                  Share Your Discovery!
                </Typography>
                <IconButton onClick={handleClose}>
                  <FaTimes />
                </IconButton>
              </div>

              <div className="flex items-center bg-white border p-3 rounded-md mb-4">
                {/* You can replace this with the product image if needed */}
                <img
                  src={product?.img1}
                  alt={product?.title}
                  className="w-12 h-12 mr-4 "
                />
                <p className="font-bold text-2xl md:text-3xl  heading-font">
                  {product?.title}
                </p>
              </div>

              <div className="flex items-center justify-between bg-gray-100 rounded-md">
                <input
                  type="text"
                  readOnly
                  value={productUrl}
                  className="w-full bg-transparent p-2 para-font"
                />
                <Button
                  variant="contained"
                  onClick={copyToClipboard}
                  style={{ backgroundColor: "#e27945", width: "8rem" }}
                >
                  Copy URL
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          <div className="border-b border-black my-5 md:mr-20 mr-5"></div>
          <p className="para-font text-color">{product?.desc}</p>

          <div className="flex items-center gap-2 mt-3 mb-1">
            <p className="font-semibold text-xl product_price_text-color">
              {/* {currencySymbol} {formatPrice(product?.totalPrice)} */}

              {product?.totalPrice == 0
                ? " "
                : `${currencySymbol} ${formatPrice(product?.totalPrice)}`}
            </p>
          </div>

          <div className="mb-3">
            <p className="text-color text-xs para-font">
              MRP Incl. of all taxes.
            </p>
          </div>

          <div className="mb-3">
            <p
              style={{ color: product?.stock === 0 ? "red" : "black" }}
              className={`para-font font-medium ${
                product?.stock === 0 ? "text-lg" : "text-sm"
              }`}
            >
              {product?.stock === 0
                ? "Sold Out"
                : `Available Stock: ${product?.stock}`}
            </p>
          </div>

          <div className="my-3 flex items-center gap-8">
            {sizes.length > 0 && (
              <div className="md:w-1/5 w-2/6">
                <label
                  htmlFor="size"
                  className="heading-font font-medium text-xs block mb-1 text-color"
                >
                  SIZE:
                </label>
                <select
                  id="size"
                  value={selectedSize}
                  onChange={(e) => setSelectedSize(e.target.value)}
                  className="w-full border border-gray-200 text-sm outline-none pr-3 block p-2.5
                    bg-white bg-opacity-30 backdrop-blur-md shadow-lg 
                    hover:bg-opacity-40 transition duration-300 ease-in-out"
                >
                  <option value="" disabled>
                    Select Size
                  </option>
                  {sizes.map((size, index) => (
                    <option
                      key={index}
                      className="para-font text-xs text-color"
                    >
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {weights.length > 0 && (
              <div className="md:w-1/5 w-2/6">
                <label
                  htmlFor="weight"
                  className="heading-font font-medium text-xs block mb-1 text-color"
                >
                  WEIGHT:
                </label>
                <select
                  id="weight"
                  value={selectedWeight}
                  onChange={(e) => setSelectedWeight(e.target.value)}
                  className="w-full border border-gray-200 text-sm outline-none pr-3 block p-2.5
                    bg-white bg-opacity-30 backdrop-blur-md shadow-lg 
                    hover:bg-opacity-40 transition duration-300 ease-in-out"
                >
                  <option value="" disabled>
                    Select Weight
                  </option>
                  {weights.map((weight, index) => (
                    <option
                      key={index}
                      className="para-font text-xs text-color"
                    >
                      {weight}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {purities.length > 0 && (
              <div className="md:w-1/5 w-2/6">
                <label
                  htmlFor="purity"
                  className="heading-font font-medium text-xs block mb-1 text-color"
                >
                  PURITY:
                </label>
                <select
                  id="purity"
                  value={selectedPurity}
                  onChange={(e) => setSelectedPurity(e.target.value)}
                  className="w-full border border-gray-200 text-sm outline-none pr-3 block p-2.5
                    bg-white bg-opacity-30 backdrop-blur-md shadow-lg 
                    hover:bg-opacity-40 transition duration-300 ease-in-out"
                >
                  <option value="" disabled>
                    Select Purity
                  </option>
                  {purities.map((purity, index) => (
                    <option
                      key={index}
                      className="para-font text-xs text-color"
                    >
                      {purity}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {product?.stock > 0 && (
            <div className="mt-6 flex items-center gap-3">
              <span className="font-semibold text-sm text-color">Qty: </span>
              <div className="flex items-center gap-3">
                <button
                  aria-label="Increase quantity"
                  onClick={handleQtyIncre}
                  className={`button-colors bg-[#e27945] text-white p-2 rounded-full 
                        backdrop-blur-md bg-opacity-40 border border-white/20 
                        shadow-lg transition-all duration-300 ease-in-out 
                        hover:shadow-xl hover:bg-opacity-50 active:shadow-md active:scale-95`}
                  disabled={qty >= product?.stock}
                >
                  <FaPlus size={10} />
                </button>
                <span className="text-lg font-semibold w-6 text-center text-color">
                  {qty}
                </span>
                <button
                  aria-label="Decrease quantity"
                  onClick={handleQtyDecre}
                  className={`button-colors bg-[#e27945] text-white p-2 rounded-full 
                        backdrop-blur-md bg-opacity-40 border border-white/20 
                        shadow-lg transition-all duration-300 ease-in-out 
                        hover:shadow-xl hover:bg-opacity-50 active:shadow-md active:scale-95`}
                >
                  <FaMinus size={10} />
                </button>
              </div>
            </div>
          )}

          {product?.stock > 0 && (
            <div className="flex items-center mt-6 mb-6 mr-3 gap-2 flex-row lg:flex-col justify-between md:flex-col xl:flex-row">
              <div className="flex flex-row gap-4">
                <button
                  aria-label="Add to cart"
                  onClick={addToCart}
                  className="heading-font product_button-color text-white px-14 py-3 md:px-24 rounded-sm md:w-auto text-xs lg:text-xs md:text-base"
                >
                  ADD TO CART
                </button>
                <div className="flex justify-center border border-black items-center">
                  <button
                    aria-label={
                      isInWishlist ? "Remove from wishlist" : "Add to wishlist"
                    }
                    className="p-2"
                    onClick={toggleWishlist}
                  >
                    {token ? (
                      isInWishlist ? (
                        <FaHeart size={28} className="text-orange" />
                      ) : (
                        <TbHeartPlus size={28} className="text-color" />
                      )
                    ) : (
                      <TbHeartPlus size={28} className="text-color" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Product Tab */}
          <ProductTabs
            color={product?.color}
            metalType={product?.metalType}
            title={product?.title}
            description={product?.desc}
            gender={product?.gender}
            productCode={product?.productCode}
            size={product?.size}
            category={product?.category}
            subCategory={product?.subCategory}
          />

          {/* Help Section */}
          <HelpSection handleWhatsApp={handleWhatsApp} />
        </div>
      </div>
      {/* All Products */}
      <div className="w-full text-left mt-8 px-4 xl:px-14">
        <h2 className="heading-font text-[#b87253] text-2xl lg:text-3xl font-bold mb-4">
          Related Products
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 place-items-center mt-10 md:px-8 max-w-7xl 2xl:mx-auto 2xl:gap-28">
          {product?.relatedProducts?.length === 0 ? (
            <div className="text-center text-gray-500 text-xl col-span-full">
              No products available.
            </div>
          ) : (
            product?.relatedProducts?.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};
