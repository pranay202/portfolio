import React, { useState, useEffect, useRef } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const images = [
  {
    src: "/assets/Home/Main_banners/banner 1.webp",
    link: "/shop/rings",
  },
  {
    src: "/assets/Home/Main_banners/banner 2.webp",
    link: "/shop/bracelets",
  },
  {
    src: "/assets/Home/Main_banners/banner 3.webp",
    link: "/shop/necklace",
  },
];

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const intervalRef = useRef(null);
  const imageCache = useRef({});
  const nextSlideRef = useRef(() => {}); // Stores nextSlide function reference
  const navigate = useNavigate();

  // ✅ Preload images only once (No useCallback needed)
  const preloadImages = () => {
    images.forEach(({ src }) => {
      if (!imageCache.current[src]) {
        const img = new Image();
        img.src = src;
        imageCache.current[src] = img;
      }
    });
  };

  useEffect(() => {
    preloadImages();
  }, []); // ✅ Runs only once

  // ✅ Store latest nextSlide function in a ref (Prevents re-renders)
  useEffect(() => {
    nextSlideRef.current = () => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };
  }, []);

  // ✅ Set up auto-slide with stable function reference
  useEffect(() => {
    intervalRef.current = setInterval(() => nextSlideRef.current(), 3000);
    return () => clearInterval(intervalRef.current);
  }, []);

  // ✅ Pause on hover, resume on leave
  const pauseAutoSlide = () => clearInterval(intervalRef.current);
  const resumeAutoSlide = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => nextSlideRef.current(), 3000);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + images.length) % images.length
    );
  };

  const handleBannerClick = (link) => {
    navigate(link);
  };

  return (
    <div
      className="relative w-full overflow-hidden group"
      onMouseEnter={pauseAutoSlide} // ⏸️ Pause on hover
      onMouseLeave={resumeAutoSlide} // ▶️ Resume on leave
    >
      {/* Image Container */}
      <div
        className="flex transition-transform duration-500 ease-in-out will-change-transform"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map(({ src, link }, index) => (
          <div key={index} className="w-full flex-shrink-0 cursor-pointer">
            <img
              src={src}
              alt={`Slide ${index + 1}`}
              width="1920"
              height="600"
              className="w-full h-auto object-cover"
              // className="w-full md:h-[28em] lg:h-[36em] 2xl:h-[42em] h-auto object-cover"
              onClick={() => handleBannerClick(link)}
              //loading={index === 0 ? "eager" : "lazy"}
              //fetchpriority={index === 0 ? "high" : "auto"}
            />
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="text-white rounded-full absolute top-1/2 left-3 transform -translate-y-1/2 focus:outline-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-label="Previous Slide"
      >
        <FaChevronLeft size={26} />
      </button>

      <button
        onClick={() => nextSlideRef.current()}
        className="text-white rounded-full absolute top-1/2 right-3 transform -translate-y-1/2 focus:outline-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        aria-label="Next Slide"
      >
        <FaChevronRight size={26} />
      </button>
    </div>
  );
};

export default React.memo(Carousel);
