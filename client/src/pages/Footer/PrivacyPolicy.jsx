import React from "react";
import {
  MdSecurity,
  MdPrivacyTip,
  MdOutlineContactSupport,
} from "react-icons/md";
import { FaInfoCircle } from "react-icons/fa";

const PrivacyPolicy = () => {
  return (
    <div className="bg-[#F9F7F5] min-h-screen font-sans py-12 px-6 md:px-20 lg:px-32 pt-32 md:pt-48">
      {/* Title */}
      <h1 className="heading-font text-3xl md:text-5xl font-bold text-[#232222] mb-12 text-center">
        Privacy Policy
      </h1>

      {/* Content Section */}
      <div className="cursive-font text-[#555555] leading-relaxed text-lg space-y-12">
        <section className="flex flex-col md:flex-row gap-8 items-start">
          <MdPrivacyTip size={50} className="text-[#b87253] flex-shrink-0" />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              Introduction
            </h2>
            <p className="cursive-font">
              At DKRAJ Jewels, your privacy is of utmost importance to us. This
              policy outlines how we collect, use, and protect your personal
              information when you interact with our services.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row gap-8 items-start">
          <MdSecurity size={50} className="text-[#b87253] flex-shrink-0" />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              Information We Collect
            </h2>
            <ul className="cursive-font list-disc list-inside space-y-2">
              <li>
                <span className="font-medium">Personal Data:</span> Includes
                your name, email address, phone number, and shipping details.
              </li>
              <li>
                <span className="font-medium">Usage Data:</span> Information
                about your interactions with our website, such as pages visited
                and time spent.
              </li>
              <li>
                <span className="font-medium">Payment Details:</span> Necessary
                details for completing your transactions.
              </li>
            </ul>
          </div>
        </section>

        <section className="flex flex-col md:flex-row gap-8 items-start">
          <FaInfoCircle size={45} className="text-[#b87253] flex-shrink-0" />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              How We Use Your Information
            </h2>
            <p className="cursive-font">
              Your data is used to provide better services, process your orders,
              and enhance your shopping experience. Rest assured, your
              information is handled responsibly and securely.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row gap-8 items-start">
          <MdOutlineContactSupport
            size={50}
            className="text-[#b87253] flex-shrink-0"
          />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              Your Rights
            </h2>
            <p className="cursive-font">
              You have the right to access, modify, or delete your personal data
              at any time. If you have concerns or questions, feel free to reach
              out to us using the contact details provided below.
            </p>
          </div>
        </section>

        <section className="flex flex-col md:flex-row gap-8 items-start">
          <MdOutlineContactSupport
            size={50}
            className="text-[#b87253] flex-shrink-0"
          />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              Contact Us
            </h2>
            <p className="cursive-font">
              If you have any questions regarding our privacy practices, feel
              free to contact us:
            </p>
            <ul className="cursive-font mt-4 space-y-2">
              <li>
                <span className="font-medium">Email:</span> contact@dkraj.com
              </li>
              <li>
                <span className="font-medium">Phone:</span> +91-959 179 1000
              </li>
              <li>
                <span className="font-medium">Address:</span> Dhampur, 246761
              </li>
            </ul>
          </div>
        </section>
      </div>

      {/* Image Section */}
      <div className="mt-12 text-center">
        <img
          src="/assets/images/logodkrajnew.webp"
          alt="Privacy illustration"
          className="mx-auto rounded-lg shadow-lg"
          width={440}
        />
        <p className="cursive-font text-sm text-[#888] mt-4">
          Your trust is our priority. We ensure complete transparency and
          security in handling your data.
        </p>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
