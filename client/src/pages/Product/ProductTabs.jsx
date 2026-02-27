import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function ProductTabs({
  title,
  description,
  gender,
  productID,
  productCode,
  metalType,
  color,
  size,
  category,
  subCategory,
}) {
  const [activeTab, setActiveTab] = useState("size");
  const [expandedTab, setExpandedTab] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // Modal state
  const navigate = useNavigate();

  const toggleTab = (tab) => {
    setExpandedTab(expandedTab === tab ? null : tab);
  };

  const renderContent = (tab) => {
    switch (tab) {
      case "editor":
        return (
          <p className="mt-4 cursive-font text-gray-700 text-xs leading-7">
            A captivating fusion of tradition and contemporary design, this
            exquisite ring by Ailes will be a standout addition to any curated
            jewellery collection. Its focal point is a radiant Arabic letter
            accent, traced with diamonds and artfully detailed with vibrant
            enamel for a playful pop of colour. Use this statement piece to
            express your personal style on any occasion.
          </p>
        );
      case "size":
        return (
          <div className="mt-4 text-gray-700">
            <ul className="list-disc ml-5 space-y-1 cursive-font">
              <li>
                We recommend choosing your regular size or fit preference for
                our jewelry to ensure the best experience.
              </li>
            </ul>
            <ul className="list-disc ml-5 space-y-1 cursive-font pt-4">
              <li>Size: {size?.join(", ")}</li>
            </ul>
            {/* <button
              onClick={() => setIsModalOpen(true)}
              className="text-red-500 mt-2 block underline"
            >
              Size & Fit Guide
            </button> */}
          </div>
        );
      case "design":
        return (
          <div className="mt-4 text-gray-700">
            <ul className="list-disc ml-5 space-y-1 cursive-font">
              <li>Title: {title}</li>
              <li className="capitalize">Category: {category}</li>
              {subCategory && subCategory.trim() !== "" && (
                <li className="capitalize">Sub Category: {subCategory}</li>
              )}
              <li>Description: {description}</li>
              <li>Metal Type: {metalType}</li>
              <li>Color: {color}</li>
              <li>Gender: {gender}</li>
              <li>Country: Made in Qatar</li>
              <li>Product Code: {productCode}</li>
            </ul>
          </div>
        );
      case "delivery":
        return (
          <div>
            <p className="mt-4 text-gray-700 cursive-font font-semibold text-left">
              Depending on the item, the following delivery times are available
            </p>
            <p className="cursive-font text-gray-700 text-xs mt-2 mb-2 font-semibold">
              Shipment from QTR
            </p>
            <ul className="list-disc ml-5 space-y-1 text-gray-700 cursive-font text-xs leading-7">
              <li>
                <span className="font-semibold">1-3 working days</span> <br />
                Free for orders above 500 QAR <br /> 10 QAR for orders below 500
                QAR
              </li>
            </ul>
            <p className="cursive-font text-gray-700 font-semibold text-xs mt-2 mb-2">
              All deliveries are offered based on availability.
            </p>
            <p className="mt-4 text-gray-700 cursive-font font-semibold text-left">
              Free Returns
            </p>
            <p className="cursive-font text-gray-700 text-xs mt-2 leading-5">
              Subject to meeting the conditions set out in this Returns &
              Exchanges section, we offer a “No Questions Asked” free returns
              policy which allows you to return delivered items to us for any
              reason up to 7 days from the delivery of your order, free of
              charge.
            </p>
            <button
              className="text-red-500 mt-4 block text-sm underline"
              onClick={() => navigate("/delivery-details")}
            >
              Show More
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="xl:ml-1 p-0 border border-gray-300 max-w-2xl mx-auto md:mr-2">
      {/* Accordion for screens below xl */}
      <div className="block xl:hidden">
        {/* <div
          className="heading-font border-b cursor-pointer py-4 px-4 text-gray-700 font-semibold flex justify-between items-center"
          onClick={() => toggleTab("editor")}
        >
          Editor's advice
          <span className="text-2xl">{expandedTab === "editor" ? "−" : "+"}</span>
        </div> */}
        {expandedTab === "editor" && (
          <div className="px-4 py-2 text-sm">{renderContent("editor")}</div>
        )}

        <div
          className="heading-font border-b cursor-pointer py-4 px-4 text-gray-700 font-semibold flex justify-between items-center"
          onClick={() => toggleTab("size")}
        >
          Size & Fit
          <span className="text-2xl">{expandedTab === "size" ? "−" : "+"}</span>
        </div>
        {expandedTab === "size" && (
          <div className="px-4 py-2 text-sm">{renderContent("size")}</div>
        )}

        <div
          className="heading-font border-b cursor-pointer py-4 px-4 text-gray-700 font-semibold flex justify-between items-center"
          onClick={() => toggleTab("design")}
        >
          Design details
          <span className="text-2xl">
            {expandedTab === "design" ? "−" : "+"}
          </span>
        </div>
        {expandedTab === "design" && (
          <div className="px-4 py-2 text-sm">{renderContent("design")}</div>
        )}

        <div
          className="heading-font border-b cursor-pointer py-4 px-4 text-gray-700 font-semibold flex justify-between items-center"
          onClick={() => toggleTab("delivery")}
        >
          Delivery & Free Returns
          <span className="text-2xl">
            {expandedTab === "delivery" ? "−" : "+"}
          </span>
        </div>
        {expandedTab === "delivery" && (
          <div className="px-4 py-2 text-sm">{renderContent("delivery")}</div>
        )}
      </div>

      {/* Horizontal tabs for xl and above */}
      <div className="hidden xl:block">
        <div className="flex border-b border-gray-300">
          {/* <button
            onClick={() => setActiveTab("editor")}
            className={`flex-1 py-2 text-xs text-center cursive-font text-gray-700 ${
              activeTab === "editor"
                ? "font-semibold border-b-2 border-black"
                : "bg-gray-100 border-r-2"
            }`}
          >
            Editor's advice
          </button> */}
          <button
            onClick={() => setActiveTab("size")}
            className={`flex-1 py-2 text-xs text-center cursive-font text-gray-700 ${
              activeTab === "size"
                ? "font-semibold border-b-2 border-black"
                : "bg-gray-100 border-r-2"
            }`}
          >
            Size & Fit
          </button>
          <button
            onClick={() => setActiveTab("design")}
            className={`flex-1 py-2 text-xs text-center cursive-font text-gray-700 ${
              activeTab === "design"
                ? "font-semibold border-b-2 border-black"
                : "bg-gray-100 border-r-2"
            }`}
          >
            Design details
          </button>
          <button
            onClick={() => setActiveTab("delivery")}
            className={`flex-1 py-2 text-xs text-center cursive-font text-gray-700 ${
              activeTab === "delivery"
                ? "font-semibold border-b-2 border-black"
                : "bg-gray-100 border-r-2"
            }`}
          >
            Delivery & Free Returns
          </button>
        </div>
        <div className="p-4 text-sm">{renderContent(activeTab)}</div>
      </div>
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-[#f5f0eb] rounded-lg p-6 max-w-md w-full">
            <h2 className="heading-font text-xl font-semibold mb-4">
              Size & Fit Guide
            </h2>
            <table className="cursive-font w-full text-center border-collapse">
              <thead>
                <tr>
                  <th className="heading-font border-b p-2 text-lg">Size</th>
                  <th className="heading-font border-b p-2 text-lg">
                    Measurement (mm)
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border-b p-2">Small</td>
                  <td className="border-b p-2">50-52</td>
                </tr>
                <tr>
                  <td className="border-b p-2">Medium</td>
                  <td className="border-b p-2">53-55</td>
                </tr>
                <tr>
                  <td className="border-b p-2">Large</td>
                  <td className="border-b p-2">56-58</td>
                </tr>
              </tbody>
            </table>
            <div className="flex justify-center">
              <button
                onClick={() => setIsModalOpen(false)}
                className="heading-font mt-4 bg-transparent text-black border-2 border-gray-400 py-1 px-8 rounded shadow-md hover:bg-red-200"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductTabs;
