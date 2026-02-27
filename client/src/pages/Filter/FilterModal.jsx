import React, { useState } from "react";
import { SlArrowDown, SlArrowUp } from "react-icons/sl";
import { MdClose } from "react-icons/md";

const FilterModal = ({ isOpen, toggleModal, applyFilters, category }) => {
  const [filters, setFilters] = useState([]);
  const [priceOpen, setPriceOpen] = useState(false);
  const [typeOpen, setTypeOpen] = useState(false);
  const [genderOpen, setGenderOpen] = useState(false);

  const categoryTypes = {
    rings: ["Cocktail Rings", "Solitaire Rings", "Casual Rings", "Haath Phool"],
    earrings: ["Danglers", "Solitaire", "Studs"],
    necklace: ["Wedding Sets", "Only Necklaces"],
    pendantSets: ["Only Pendants", "Pendants With Earrings"],
    headJewelleries: ["Maang Tika", "Head Bands"],
    kid: ["Chains With Pendants", "Earrings", "Bangles", "Nazariya"],
  };

  const types = categoryTypes[category] || [];

  const handleFilterSelection = (filter) => {
    setFilters((prevFilters) =>
      prevFilters.includes(filter)
        ? prevFilters.filter((f) => f !== filter)
        : [...prevFilters, filter]
    );
  };

  const handleApplyFilters = () => {
    applyFilters(filters);
    toggleModal(); // Close the modal after applying filters
  };

  return (
    <div>
      {/* Modal Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-30 z-40 backdrop-blur-sm transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={toggleModal}
      ></div>

      {/* Modal Content */}
      <div
        className={`fixed left-0 top-0 xl:top-[10.2em] h-full xl:h-[78vh] w-80 bg-[#fff] z-50 shadow-lg transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Modal Header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="heading-font md:text-2xl font-semibold text-b87253">Filter</h2>
          <button
            onClick={toggleModal}
            className="text-gray-600 hover:text-b87253 transition text-xl"
          >
            <MdClose />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 overflow-y-auto h-[calc(100%-140px)]">
          <div className="border rounded-lg p-4">
            {/* Price Section */}
            <div>
              <button
                className="heading-font w-full text-left font-medium text-gray-800 flex justify-between items-center py-2"
                onClick={() => setPriceOpen(!priceOpen)}
              >
                Price
                <span>{priceOpen ? <SlArrowUp /> : <SlArrowDown />}</span>
              </button>
              {priceOpen && (
                <div className="mt-2">
                  {["<25000", "20000 to 30000", "30000 to 40000", ">40000"].map(
                    (price) => (
                      <button
                        key={price}
                        onClick={() => handleFilterSelection(price)}
                        className={`border rounded-full px-4 py-1 text-sm ${
                          filters.includes(price)
                            ? "bg-[#EAE3D4] border-[#eac87e] philosopher-font text-b87253"
                            : "text-b87253 hover:bg-b87253 hover:bg-[#EAE3D4]"
                        } transition mr-2 mb-2`}
                      >
                        {price}
                      </button>
                    )
                  )}
                </div>
              )}
            </div>

            {/* Type Section */}
            {types.length > 0 && (
              <div className="mt-4">
                <button
                  className="heading-font w-full text-left font-medium text-gray-800 flex justify-between items-center py-2"
                  onClick={() => setTypeOpen(!typeOpen)}
                >
                  Type
                  <span>{typeOpen ? <SlArrowUp /> : <SlArrowDown />}</span>
                </button>
                {typeOpen && (
                  <div className="mt-2">
                    {types.map((type) => (
                      <button
                        key={type}
                        onClick={() => handleFilterSelection(type)}
                        className={`border rounded-full px-4 py-1 text-sm ${
                          filters.includes(type)
                            ? "bg-[#EAE3D4] border-[#eac87e] cursive-font text-b87253"
                            : "text-b87253 hover:bg-b87253 hover:bg-[#EAE3D4]"
                        } transition mr-2 mb-2`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Gender Section */}
            <div className="mt-4">
              <button
                className="heading-font w-full text-left font-medium text-gray-800 flex justify-between items-center py-2"
                onClick={() => setGenderOpen(!genderOpen)}
              >
                Gender
                <span>{genderOpen ? <SlArrowUp /> : <SlArrowDown />}</span>
              </button>
              {genderOpen && (
                <div className="mt-2">
                  {["Men", "Women", "Kids"].map((gender) => (
                    <button
                      key={gender}
                      onClick={() => handleFilterSelection(gender)}
                      className={`border rounded-full px-4 py-1 text-sm ${
                        filters.includes(gender)
                          ? "bg-[#EAE3D4] border-[#eac87e] cursive-font text-b87253"
                          : "text-b87253 hover:bg-b87253 hover:bg-[#EAE3D4]"
                      } transition mr-2 mb-2`}
                    >
                      {gender}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t flex justify-between items-center space-x-4 pb-6">
          <button
            onClick={() => {
              setFilters([]);
              applyFilters([]);
              toggleModal();
            }}
            className="border-2 bg-[#f8e1d8] hover:bg-[#db8282] border-gray-400 rounded-full px-4 py-2 text-gray-800 font-semibold transition"
          >
            Clear Filters
          </button>
          <button
            onClick={handleApplyFilters}
            className="border-2 bg-[#EAE3D4] hover:bg-[#ead4a6] border-gray-400 rounded-full px-4 py-2 text-gray-800 font-semibold transition"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;
