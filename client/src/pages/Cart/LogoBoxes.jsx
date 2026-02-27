import React from 'react';

const data = [
  { img: '/assets/Cart/dkraj.webp', title: 'Purity Guaranteed', description: 'on every online purchase' },
  { img: '/assets/Cart/delivery-1.webp', title: 'Secure Delivery', description: 'by our trusted partners' },
  { img: '/assets/Cart/payment-1.webp', title: 'Easy and Secure Payments', description: 'backed by Razorpay' },
];

const LogoBoxes = () => {
  return (
    <div className="flex justify-between gap-2 p-4">
      {data.map((item, index) => (
        <div key={index} className="flex-1 px-2">
          <div className="flex flex-col items-center bg-transparent border-2 border-[#832729] rounded-2xl shadow-lg px-0 py-2 hover:shadow-xl transition-all">
            <img
              src={item.img}
              alt={item.title}
              className="mb-2 w-14 h-14 object-contain"
            />
            <p className="heading-font text-center text-lg font-semibold text-gray-700">{item.title}</p>
            <p className="cursive-font text-center text-xs font-medium text-gray-700">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LogoBoxes;
