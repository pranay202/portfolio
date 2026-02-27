import React, { memo, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const imageData = [
  {
    name: "Danglers",
    img: "/assets/Home/Popular_Products/popular product 2-min.webp",
    description:
      "Elegance in motion – our danglers are crafted to sway gracefully, turning every movement into a dazzling statement.",
    link: "/shop/danglers",
  },
  {
    name: "Cocktail Rings",
    img: "/assets/Home/Popular_Products/cocktailring.webp",
    description:
      "Bold and captivating – our cocktail rings are designed to steal the spotlight with their intricate detailing.",
    link: "/shop/cocktail-rings",
  },
  {
    name: "Wedding Sets",
    img: "/assets/Home/Popular_Products/weddingset.webp",
    description:
      "Timeless charm – our wedding sets are a perfect blend of tradition and modernity, designed for your forever moments.",
    link: "/shop/wedding-sets",
  },
];

const PopularProducts = () => {
  const [cachedImages, setCachedImages] = useState([]);

  useEffect(() => {
    const preloadImages = async () => {
      const promises = imageData.map(({ img }) => {
        return new Promise((resolve) => {
          const imgElement = new Image();
          imgElement.src = img;
          imgElement.onload = () => resolve({ img, loaded: true });
          imgElement.onerror = () => resolve({ img, loaded: false });
        });
      });
  
      const loadedImages = await Promise.all(promises);
      setCachedImages(loadedImages);
    };
  
    preloadImages();
  }, []); // ✅ Empty dependency array ensures it runs only once.  

  return (
    <div className="highlists-bg md:px-12 px-5 md:py-14 py-4">
      <p className="heading-font text-center font-semibold md:text-3xl text-xl mb-2">
        Popular Products
      </p>
      <p className="cursive-font text-center md:text-base text-sm text-gray-600 mb-9">
        Handpicked Selection of Our Most Popular Pieces
      </p>

      <div className="grid md:grid-cols-3 grid-cols-1 justify-items-center md:gap-8 gap-5">
        {imageData.map(({ name, img, description, link }) => {
          const cachedImg = cachedImages.find((cached) => cached.img === img);
          return (
            <Link
              to={link}
              key={name}
              className="bg-white rounded-md w-full flex flex-col items-center shadow-md shadow-gray-200 p-4 hover:shadow-lg transition duration-300"
            >
              {cachedImg && cachedImg.loaded ? (
                <img
                  src={img}
                  alt={name}
                  className="rounded-md"
                  //loading="lazy"
                />
              ) : (
                <div className="h-40 w-full bg-gray-300 animate-pulse rounded-md" />
              )}
              <p className="heading-font text-xl font-semibold mt-3">{name}</p>
              <p className="patrik-font text-sm text-center mt-1">{description}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default memo(PopularProducts);
