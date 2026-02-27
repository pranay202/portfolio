import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import { IoCloseCircle } from "react-icons/io5";
import { getCart } from "../../actions/cartActions";
import { useDispatch } from "react-redux";
import { API_URL } from "../../config/api.config";

// const API_URL = import.meta.env.VITE_API_KEY;

const Coupon = () => {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [appliedDiscount, setAppliedDiscount] = useState(null);

  const dispatch = useDispatch();

  // Fetch applied discount on component mount
  useEffect(() => {
    const fetchAppliedDiscount = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/api/v7/discount/check-discount`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (response.status === 200 && response.data.discountApplied) {
          setAppliedDiscount(response.data.discountApplied);
        }
      } catch (error) {
        console.error("Error fetching applied discount:", error);
      }
    };

    fetchAppliedDiscount();
  }, []);

  const handleRedeemCode = async () => {
    // if (!code.trim()) {
    //   toast.error("Please enter a valid coupon code.");
    //   return;
    // }

    if (typeof code !== "string" || !code.trim()) {
      toast.error("Please enter a valid coupon code.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axios.post(
        `${API_URL}/api/v7/discount/apply-discount`,
        { code },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        const { discountApplied } = response.data.cart;
        setAppliedDiscount(discountApplied);
        toast.success(response.data.message || "Coupon applied successfully!");
        dispatch(getCart());
      }
    } catch (error) {
      if (error.response) {
        toast.error(error.response.data.message || "Failed to apply coupon.");
      } else {
        toast.error(
          "An error occurred while applying the coupon. Please try again."
        );
      }
      console.error("Error applying coupon:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveDiscount = async () => {
    setIsLoading(true);

    try {
      const response = await axios.delete(
        `${API_URL}/api/v7/discount/remove-discount`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.status === 200) {
        setAppliedDiscount(null); // Remove the applied discount from state
        toast.success(
          response.data.message || "Discount removed successfully!"
        );
        dispatch(getCart());
      }
    } catch (error) {
      if (error.response) {
        toast.error(
          error.response.data.message || "Failed to remove discount."
        );
      } else {
        toast.error(
          "An error occurred while removing the discount. Please try again."
        );
      }
      console.error("Error removing discount:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <div className="mb-3 lg:ml-0 md:mx-8 ml-0">
        <div className="flex items-center">
          <div className="border rounded-full p-2 shadow-xl">
            <img
              src="/assets/Checkout/giftcard.webp"
              alt="Location"
              width={24}
              height={24}
            />
          </div>
          <div className="heading-font py-2 px-4 text-[#832729] sm:text-xl text-lg">
            GIFTCARD AND VOUCHERS
          </div>
        </div>
        <div className="py-2 px-4 pl-14">
          <input
            type="text"
            className="border border-[#832729] rounded-lg px-4 py-2"
            placeholder="Enter Coupon Code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            disabled={isLoading} // Disable only when loading
          />
          <button
            onClick={handleRedeemCode}
            // disabled={isLoading || !code.trim()} // Allow clicking only if a valid code is entered
            disabled={isLoading} // Allow clicking only if a valid code is entered
            className={`flex heading-font bg-[#e7dcc5] text-[#232222] font-semibold px-8 py-2 rounded-md shadow-md 
              hover:bg-[#b87253] hover:text-white transition mt-4 text-sm border border-[#f6d897] 
              items-center justify-center gap-2 ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
          >
            {isLoading ? "Applying..." : "Redeem Code"}
          </button>
        </div>

        {appliedDiscount && appliedDiscount.code && (
          <div className="mt-4 ml-14 flex items-center bg-[#f8f1e4] border border-[#e0c4a3] rounded-lg p-4 shadow-lg">
            <div className="text-[#6b3a1c] font-medium flex-grow">
              <span className="heading-font text-[#5a2b16] font-semibold">
                Applied Code:
              </span>{" "}
              <span className="cursive-font bg-[#e0c4a3] px-2 py-1 rounded-md text-white text-sm shadow-md">
                {appliedDiscount.code}
              </span>{" "}
              <span className="cursive-font text-sm text-[#7d3d24]">
                (Discount: {appliedDiscount.discountPercentage}%)
              </span>
            </div>
            <IoCloseCircle
              onClick={handleRemoveDiscount}
              disabled={isLoading}
              className="ml-4 text-gray-500 hover:text-gray-600 transition transform hover:scale-110 text-4xl bg-transparent"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default Coupon;
