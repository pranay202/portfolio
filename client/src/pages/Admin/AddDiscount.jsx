import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { addDiscountCode } from "../../actions/dashboardActions";

const AddDiscount = () => {
  const [code, setCode] = useState("");
  const [discountPercentage, setDiscountPercentage] = useState("");
  const [usageLimit, setUsageLimit] = useState(1);
  const [expiresAt, setExpiresAt] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (!expiresAt) {
      alert("Please select an expiration date");
      return;
    }
    const couponData = {
      code,
      discountPercentage: Number(discountPercentage),
      usageLimit: Number(usageLimit),
      expiresAt: expiresAt.toISOString(),
    };
    dispatch(addDiscountCode(couponData));
  };

  return (
    <div className="min-h-screen bg-[#f9f7f5] flex items-center justify-center pt-32">
      <div className="w-full max-w-md p-6 bg-white shadow-md rounded-lg">
        <h1 className="text-2xl font-semibold text-[#232222] text-center mb-6">
          Add Discount Code
        </h1>

        <div className="mb-4">
          <label className="block text-[#b87253] font-medium mb-2">Code</label>
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Enter discount code"
            className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
          />
        </div>

        <div className="mb-4">
          <label className="block text-[#b87253] font-medium mb-2">Discount Percentage</label>
          <input
            type="number"
            value={discountPercentage}
            onChange={(e) => setDiscountPercentage(e.target.value)}
            placeholder="Enter discount percentage"
            className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
          />
        </div>

        <div className="mb-4">
          <label className="block text-[#b87253] font-medium mb-2">Usage Limit</label>
          <input
            type="number"
            value={usageLimit}
            onChange={(e) => setUsageLimit(e.target.value)}
            className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
          />
        </div>

        <div className="mb-4">
          <label className="block text-[#b87253] font-medium mb-2">Expiration Date</label>
          <DatePicker
          placeholderText="Select Expiration Date and Time"
            selected={expiresAt}
            onChange={(date) => setExpiresAt(date)}
            showTimeSelect
            dateFormat="yyyy-MM-dd HH:mm:ss"
            className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
          />
        </div>

        <div className="flex justify-between items-center mt-4">
          <button
            onClick={handleSubmit}
            className="w-1/2 mr-2 py-2 bg-[#b87253] text-white font-semibold rounded hover:bg-[#ac694c] transition"
          >
            Add Discount
          </button>

          <button
            onClick={() => navigate("/admin/dashboard")}
            className="w-1/2 ml-2 py-2 bg-[#EAE3D4] text-[#232222] font-semibold rounded hover:bg-[#b87253] hover:text-white transition"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddDiscount;
