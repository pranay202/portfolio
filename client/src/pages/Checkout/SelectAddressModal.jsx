import { FaExclamationCircle } from "react-icons/fa";

function SelectAddressModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white p-6 rounded-lg max-w-md w-full mx-4 text-center relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 text-xl">
          &times;
        </button>

        <div className="flex items-center justify-center text-5xl text-gray-400 mb-4">
          <FaExclamationCircle />
        </div>

        <p className="heading-font text-lg font-semibold mb-4">
          Please Select The Address Before Payment.
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={onClose}
            className="cursive-font border-2 border-[#832729] text-black px-8 py-1 rounded hover:bg-[#f4cec7] transition shadow-md"
          >
            Ok
          </button>
          {/* <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="cursive-font border-2 border-[#f2daa5] bg-[#f2daa5] text-slate-800 heading-font font-medium px-4 py-2 rounded hover:bg-[#edc56e] transition"
          >
            Cancel Order
          </button> */}
        </div>
      </div>
    </div>
  );
}

export default SelectAddressModal;
