import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { API_URL } from "../../config/api.config";

// const API_URL = import.meta.env.VITE_API_KEY;

const branches = [
  {
    name: "Headquarters",
    address: "Bari Mandi, Dhampur, UP – 246761",
    phone: "+91-9591791000",
    email: "contact@dkrajjewels.com",
  },
  {
    name: "Qatar Branch",
    address: "Doha, Qatar",
    phone: "+974-30778679",
    email: "contact@dkrajjewels.com",
  },
];

export const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "", // Corrected field name
    referralSource: "", // Corrected field name
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(
        `${API_URL}/api/v10/contact/create-contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );

      if (response.ok) {
        toast.success("Message sent successfully!");
        setFormData({
          name: "",
          email: "",
          phoneNumber: "",
          referralSource: "",
          message: "",
        });
      } else {
        alert("Failed to send message.");
      }
    } catch (error) {
      toast.error("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f7f5] flex flex-col items-center py-16 px-5 pt-36 md:pt-48">
      <h1 className="heading-font text-3xl font-semibold text-[#232222] mb-10">
        Contact Us
      </h1>
      <p className="cursive-font text-lg text-center text-[#232222] mb-8 max-w-2xl">
        We’d love to hear from you. Whether you’re curious about products, a
        video appointment, or even press—we’re ready to answer all questions.
        Please send us your queries using the form below, and we will get back
        to you as soon as possible.
      </p>
      <div className="cursive-font w-full max-w-4xl bg-white shadow-md rounded-lg p-8">
        {branches.map((branch, index) => (
          <div key={index} className="mb-6 border-b pb-6 last:border-b-0">
            <h2 className="heading-font text-2xl font-medium text-[#b87253] mb-2">
              {branch.name}
            </h2>
            <p className="flex items-center text-[#232222] text-lg">
              <FaMapMarkerAlt className="mr-2 text-[#b87253]" />{" "}
              {branch.address}
            </p>
            <p className="flex items-center text-[#232222] text-lg mt-2">
              <FaPhoneAlt className="mr-2 text-[#b87253]" /> {branch.phone}
            </p>
            <p className="flex items-center text-[#232222] text-lg mt-2">
              <FaEnvelope className="mr-2 text-[#b87253]" /> {branch.email}
            </p>
          </div>
        ))}
      </div>
      <div className="cursive-font w-full max-w-3xl bg-white shadow-md rounded-lg p-8 mt-10">
        <h2 className="text-2xl font-medium text-[#b87253] mb-6">
          Send us a message
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />
          <input
            type="tel"
            name="phoneNumber"
            placeholder="Your Phone Number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />
          <input
            type="text"
            name="referralSource"
            placeholder="How did you hear about us?"
            value={formData.referralSource}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg"
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            className="w-full p-3 border rounded-lg h-32"
            required
          ></textarea>
          <button
            type="submit"
            className="w-full bg-[#b87253] text-white py-3 rounded-lg font-medium"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};
