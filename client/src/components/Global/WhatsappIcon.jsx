import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsappIcon = () => {
  return (
    <a
      href="https://wa.me/919591791000"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 bg-green-500 text-white p-2 rounded-full shadow-lg hover:bg-green-600 transition-all transform hover:scale-125 z-50 animate-bounce md:p-4 lg:p-3"
    >
      <FaWhatsapp size={28} />
    </a>
  );
};

export default WhatsappIcon;
