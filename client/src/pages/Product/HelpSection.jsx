import React, { useState } from 'react';
import { FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';

function HelpSection({handleWhatsApp}) {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="flex items-center space-x-4 mt-4 ml-1">
      <p className="text-xs text-red-500 font-medium">Need Help?</p>
      <div
        className="relative flex items-center space-x-2"
        onMouseEnter={() => setHovered('call')}
        onMouseLeave={() => setHovered(null)}
      >
        <FaPhoneAlt size={14} className="text-xl text-gray-600" />
        <a href="tel:800686277" className="text-xs font-semibold underline">CALL US</a>
        {hovered === 'call' && (
          <div className="absolute top-6 left-0 w-72 p-4 text-sm text-gray-700 border border-gray-300 bg-white shadow-lg">
            <div className="absolute -top-2 left-4 w-3 h-3 bg-white border-l border-t border-gray-300 rotate-45"></div>
            <p>
              If you need to speak to one of our customer care representatives,
              kindly reach out to us on <strong>DKRaj (959 179 1000)</strong>,
              or send an email to <a href="mailto:contact@dkraj.com" className="text-red-500">contact@dkraj.com</a>.
              We are available between <strong>10am-10pm</strong>.
            </p>
          </div>
        )}
      </div>
      <div
        className="relative flex items-center space-x-2"
        onMouseEnter={() => setHovered('whatsapp')}
        onMouseLeave={() => setHovered(null)}
        onClick={handleWhatsApp}
      >
        <FaWhatsapp size={16} className="text-xl text-gray-600" />
        <span className="text-xs font-semibold underline cursor-pointer">WHATSAPP</span>
        {hovered === 'whatsapp' && (
          <div className="absolute top-6 left-0 w-72 p-4 text-sm text-gray-700 border border-gray-300 bg-white shadow-lg">
            <div className="absolute -top-2 left-4 w-3 h-3 bg-white border-l border-t border-gray-300 rotate-45"></div>
            <p>
             Message us on <span className="text-red-500">+91 9591791000</span>.
              We are available between <strong>10am-10pm</strong>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HelpSection;
