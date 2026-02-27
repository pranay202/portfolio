import React, { memo, useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const images = [
  { name: "Head Jewelry", img: "/assets/Home/Trending/Head_Jewelry.webp" },
  { name: "Anklets", img: "/assets/Home/Trending/Anklets.webp" },
  { name: "Toe Rings", img: "/assets/Home/Trending/Toe_Rings-1.webp" },
  { name: "Nose Pins", img: "/assets/Home/Trending/Nose_Pins.webp" },
  { name: "Pendants", img: "/assets/Home/Trending/Pendants.webp" },
  { name: "Home Decor", img: "/assets/Home/Trending/Home_Decor.webp" },
];

const NextArrow = ({ onClick }) => (
  <div
    className="slick-next cursor-pointer absolute top-1/2 transform -translate-y-1/2 right-4 z-10"
    onClick={onClick}
  />
);

const PrevArrow = ({ onClick }) => (
  <div
    className="slick-prev cursor-pointer absolute top-1/2 transform -translate-y-1/2 left-4 z-10"
    onClick={onClick}
  />
);

const preloadImages = (setLoadedImages) => {
  images.forEach(({ img }) => {
    const image = new Image();
    image.src = img;
    image.onload = () => {
      setLoadedImages((prev) => ({ ...prev, [img]: true }));
    };
  });
};

const Trending = () => {
  const [loadedImages, setLoadedImages] = useState({});

  useEffect(() => {
    preloadImages(setLoadedImages);
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div className="md:p-6">
      <div className="md:mb-10 mb-5 md:pl-8 pl-4">
        <p className="text-color heading-font md:text-3xl text-xl font-semibold text-gray-800 pt-4">
          Trending
        </p>
        <p className="text-color cursive-font mt-2 md:text-base text-sm text-gray-600">
          Discover Our Trending Jewelry Pieces Crafted with Timeless Allure by
          DKRAJ JEWELS
        </p>
      </div>
      <Slider {...settings} className="relative">
        {images.map(({ name, img }, index) => (
          <div key={index} className="px-2">
            <Link
              to={`/shop/${
                name.toLowerCase() === "pendants"
                  ? "pendantSets"
                  : name.toLowerCase().replace(/\s+/g, "-")
              }`}
              className="bg-white flex relative flex-col items-center shadow-lg overflow-hidden"
            >
              {loadedImages[img] ? (
                <img
                  src={img}
                  alt={name}
                  className="md:w-full md:mx-10 h-64 w-full  object-cover transform transition-transform duration-300 hover:scale-110"
                  //loading="lazy"
                />
              ) : (
                <div className="md:w-full md:h-64 w-full h-44 bg-gray-200 animate-pulse"></div>
              )}
              <div className="py-2 absolute bottom-0 bg-black w-full pl-4 bg-opacity-40">
                <h2 className="heading-font md:text-lg text-base text-white">
                  {name}
                </h2>
              </div>
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Trending;
