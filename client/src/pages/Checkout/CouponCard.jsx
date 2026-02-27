import React from "react";

const CouponCard = () => {
  return (
    <div className="relative w-80 h-40 bg-yellow-500 text-white flex flex-col justify-center items-center border-2 border-yellow-600 rounded-xl">
      {/* Curved cutting on the left */}
      <div className="absolute -left-5 top-0 h-full w-5 bg-white rounded-l-full" />

      {/* Curved cutting on the right */}
      <div className="absolute -right-5 top-0 h-full w-5 bg-white rounded-r-full" />

      <div className="text-red-600 font-bold text-lg">Coupon Code</div>
      <div className="text-center bg-white text-yellow-500 font-bold text-2xl py-2 px-4 rounded-lg border-2 border-yellow-600">
        50% OFF
      </div>
    </div>
  );
};

export default CouponCard;