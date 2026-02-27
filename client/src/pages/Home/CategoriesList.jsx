import React, { memo, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const images = [
  { name: "Necklace", img: "/assets/Home/eoc/13.webp" },
  { name: "Earrings", img: "/assets/Home/eoc/15.webp" },
  { name: "Bracelets", img: "/assets/Home/eoc/bracelet.webp" },
  { name: "Rings", img: "/assets/Home/eoc/ring.webp" },
  { name: "Bangles", img: "/assets/Home/eoc/20.webp" },
  { name: "Mangalsutras", img: "/assets/Home/eoc/16.webp" },
  { name: "Pendants", img: "/assets/Home/eoc/12.webp" },
];

const NextArrow = memo(({ onClick }) => (
  <button
    className="slick-next absolute top-1/2 transform -translate-y-1/2 right-4 z-10 cursor-pointer"
    onClick={onClick}
    aria-label="Next Slide"
  />
));

const PrevArrow = memo(({ onClick }) => (
  <button
    className="slick-prev absolute top-1/2 transform -translate-y-1/2 left-4 z-10 cursor-pointer"
    onClick={onClick}
    aria-label="Previous Slide"
  />
));

const CategoriesList = () => {
  const imageCache = useRef({});

  useEffect(() => {
    // Preload images and store in cache
    images.forEach(({ img }) => {
      if (!imageCache.current[img]) {
        const image = new Image();
        image.src = img;
        imageCache.current[img] = image;
      }
    });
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
    <div className="text-color md:p-6 mt-[-1.4rem]">
      <div className="md:mb-10 mb-5 md:pl-8 pl-4">
        <p className="text-color heading-font md:text-3xl text-xl text-gray-800 pt-4">
          Explore Our Collections
        </p>
        <p className="para-font mt-2 md:text-base text-sm">
          Discover the Finest Jewelry Crafted with Excellence and Elegance
        </p>
      </div>
      <Slider {...settings} className="relative">
        {images.map((category, index) => (
          <div key={index} className="px-2">
            <Link
              to={`/shop/${category.name.toLowerCase()}`}
              className="bg-white flex relative flex-col items-center shadow-lg overflow-hidden"
            >
              <img
                src={category.img}
                alt={category.name}
                className="md:w-full md:mx-10 h-64 w-full  object-cover transform transition-transform duration-300 hover:scale-110"
                //loading="lazy"
              />
              <div className="py-2 absolute bottom-0 bg-black w-full pl-4 bg-opacity-40">
                <h2 className="cursive-font md:text-lg text-base text-white">{category.name}</h2>
              </div>
            </Link>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default memo(CategoriesList);
