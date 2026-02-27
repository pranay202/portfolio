import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import {
  MdOutlineLocationOn,
  MdOutlineLocalPhone,
  MdMailOutline,
} from "react-icons/md";
import { Link } from "react-router-dom";

export const Footer = () => {
  return (
    <>
      {/* Main footer content */}
      <div className="md:flex md:justify-between flex-row justify-start gap-14 items-start md:py-8 py-10 md:px-12 px-8">
        {/* Logo and company description */}
        <div className="md:w-1/3 w-full">
          <p className="heading-font font-bold text-3xl">DKRAJ</p>
          <p className="cursive-font text-sm mt-4">
            Immerse yourself in the beauty of DKRAJ JEWELS. From exquisite
            designs to unparalleled craftsmanship, our jewellery collection is a
            testament to luxury and tradition.
          </p>
          {/* Social media links */}
          <div className="mt-4 flex items-center gap-4">
          <a href="https://www.facebook.com/dkrajjewels" target="_blank" rel="noopener noreferrer" className="bg-black p-2 rounded-full">
          <FaFacebook size={24} className="text-white" />
        </a>
        <a href="https://www.instagram.com/dkrajjewels" target="_blank" rel="noopener noreferrer" className="bg-black p-2 rounded-full">
          <FaInstagram size={24} className="text-white" />
        </a>
          </div>
        </div>

        {/* Useful Links */}
        <div className="md:w-1/3 w-full md:mt-0 mt-8">
          <p className="heading-font font-bold text-xl">Useful Links</p>
          <div className="flex gap-4 mt-4">
            <ul className="cursive-font flex flex-col gap-1.5">
              <Link to="/about-us">
                <li>About Dkraj</li>
              </Link>
              <Link to="/faq-dkraj">
                <li>FAQ</li>
              </Link>
              <Link to="/faq-dkraj#returns">
                <li>Returns & Cancellations</li>
              </Link>
            </ul>
            <ul className="cursive-font flex flex-col gap-1.5">
              {/* <li>Order Tracking</li> */}

              <Link to="/faq-dkraj#terms">
                <li>Terms & Conditions</li>
              </Link>
              <Link to="/privacypolicy-dkraj">
                <li>Privacy Policy</li>
              </Link>
              <Link to="/contact">
                <li>Contact</li>
              </Link>
            </ul>
          </div>
        </div>

        {/* Contact information */}
        <div className="md:w-1/3 w-full md:mt-0 mt-8">
          <p className="heading-font font-bold text-xl">Contact</p>
          <div className="flex flex-col gap-4 mt-5">
            <ul className="cursive-font flex flex-col gap-3">
              <li className="flex items-center gap-2">
                <MdOutlineLocationOn size={24} />
                <span>India</span>
                {/* <span>India, Qatar</span> */}
              </li>
              <li className="flex items-center gap-2">
                <MdOutlineLocalPhone size={24} />
                <div className="flex flex-col md:flex-row md:gap-4">
          <span><strong>India:</strong> +91-9591791000</span>
          {/* <span><strong>Doha:</strong> +974-30778679</span> */}
        </div>
              </li>
              <li className="flex items-center gap-2">
                <MdMailOutline size={24} />
                <span>contact@dkraj.com</span>
              </li>
            </ul>
            {/* Payment options image */}
            <img
              src="/assets/images/paymentOptions.webp"
              className="h-5 w-1/2"
              alt="paymentOptions.png"
            />
          </div>
        </div>
      </div>

      {/* Footer bottom text */}
      <div className="heading-font text-center py-2 bg-gray-200 text-gray-700 md:text-sm text-xs md:xp-0 px-4">
        &copy; 2025 DKRAJ JEWELS. All Rights Reserved by DKRAJ India. Developed
        and maintained by{" "}
        <Link
          className="heading-font font-semibold text-black"
          to="https://www.dealintra.in/"
          target="_blank"
        >
          Dealintra Infotech Pvt. Ltd.
        </Link>
      </div>
    </>
  );
};
