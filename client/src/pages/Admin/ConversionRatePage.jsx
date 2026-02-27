import React, { useState } from 'react';
import { useNavigate, useParams } from "react-router-dom";
import axios from 'axios';
import { API_URL } from '../../config/api.config';

// const API_URL = import.meta.env.VITE_API_KEY;

const ConversionRatePage = () => {
  const [toCurrency, setToCurrency] = useState('INR');
  const [rate, setRate] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handlePost = async () => {
    const data = {
      fromCurrency: 'QAR',
      toCurrency,
      rate: parseFloat(rate),
    };

    const config = {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
    };

    try {
      await axios.post(
        `${API_URL}/api/v9/conversion/update-conversion-rate`,
        data,
        config
      );
      setMessage('Conversion rate updated successfully!');
    } catch (error) {
      console.error(error);
      setMessage('Failed to update conversion rate.');
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f7f5] flex items-center justify-center pt-32">
      <div className="w-full max-w-md p-6 bg-white shadow-md rounded-lg">
        <h1 className="text-2xl font-semibold text-[#232222] text-center mb-6">
          Update Conversion Rate
        </h1>

        <div className="mb-4">
          <label className="block text-[#b87253] font-medium mb-2">From Currency</label>
          <input
            type="text"
            value="QAR"
            disabled
            className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
          />
        </div>

        <div className="mb-4">
          <label className="block text-[#b87253] font-medium mb-2">To Currency</label>
          <select
            value={toCurrency}
            onChange={(e) => setToCurrency(e.target.value)}
            className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
          >
            <option value="INR">INR</option>
            <option value="USD">USD</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block text-[#b87253] font-medium mb-2">Rate</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="Enter conversion rate"
            className="w-full px-4 py-2 bg-[#f9f7f5] border border-[#EAE3D4] text-[#232222] rounded focus:outline-none focus:ring-2 focus:ring-[#b87253]"
          />
        </div>

        <div className="flex justify-between items-center mt-4">
          <button
            onClick={handlePost}
            className="w-1/2 mr-2 py-2 bg-[#b87253] text-white font-semibold rounded hover:bg-[#ac694c] transition"
          >
            Update Rate
          </button>

          <button
            onClick={() => navigate("/admin/dashboard")}
            className="w-1/2 ml-2 py-2 bg-[#EAE3D4] text-[#232222] font-semibold rounded hover:bg-[#b87253] hover:text-white transition"
          >
            Back
          </button>
        </div>

        {message && (
          <p className="mt-4 text-center text-[#b87253] font-medium">{message}</p>
        )}
      </div>
    </div>
  );
};

export default ConversionRatePage;
