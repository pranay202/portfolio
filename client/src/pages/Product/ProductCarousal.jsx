import React, { useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export const ProductCarousal = ({ imgs, setCurrentImage, onArrowClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (imgs.length > 0) {
      setCurrentImage(imgs[currentIndex]);
    }
  }, [currentIndex, imgs, setCurrentImage]);

  const goToPrevious = (e) => {
    e.preventDefault();
    onArrowClick(e); // Stop propagation for arrow clicks
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? imgs.length - 1 : prevIndex - 1
    );
  };

  const goToNext = (e) => {
    e.preventDefault();
    onArrowClick(e); // Stop propagation for arrow clicks
    setCurrentIndex((prevIndex) =>
      prevIndex === imgs.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {imgs.map((image, index) => (
          <div key={index} className="w-full flex-shrink-0">
            <img
              src={image}
              alt={`Slide ${index + 1}`}
              className="w-[800px] h-auto object-cover" // Set explicit width to increase size
            />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-between p-0 opacity-40">
        <button
          onClick={goToPrevious}
          className="text-[#000000] rounded-full focus:outline-none mr-20"
          aria-label="Previous Image"
        >
          <FaChevronLeft size={34} />
        </button>
        <button
          onClick={goToNext}
          className="text-[#000000] rounded-full focus:outline-none"
          aria-label="Next Image"
        >
          <FaChevronRight size={34} />
        </button>
      </div>
    </div>
  );
};
