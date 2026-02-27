import { useState } from "react";

function ReturnOrderModal({ isOpen, onClose, onConfirm }) {
  const [returnReason, setReturnReason] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4 text-center relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 text-xl">
          &times;
        </button>

        <p className="heading-font text-lg font-semibold mb-4">
          Please provide a reason for returning the product
        </p>

        <textarea
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
          placeholder="Enter your reason here..."
          value={returnReason}
          onChange={(e) => setReturnReason(e.target.value)}
        ></textarea>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={onClose}
            className="cursive-font border-2 border-[#faefd5] text-black px-4 py-2 rounded hover:bg-[#f4cec7] transition"
          >
            Close
          </button>
          <button
            onClick={() => {
              if (returnReason.trim()) {
                onConfirm(returnReason);
                onClose();
              }
            }}
            className="cursive-font border-2 border-[#f2daa5] bg-[#f2daa5] text-slate-800 heading-font font-medium px-4 py-2 rounded hover:bg-[#edc56e] transition"
          >
            Submit Return Request
          </button>
        </div>
      </div>
    </div>
  );
}

export default ReturnOrderModal;
