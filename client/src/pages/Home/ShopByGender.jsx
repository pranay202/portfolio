import React, { memo, useState, useEffect } from "react";
import { Link } from "react-router-dom";

const genderCategories = [
  { label: "MEN", img: "/assets/Home/Gender/men.webp", link: "/shop/gender/men" },
  { label: "KIDS", img: "/assets/Home/Gender/kid.webp", link: "/shop/gender/kid" },
  { label: "WOMEN", img: "/assets/Home/Gender/women.webp", link: "/shop/gender/women" },
];

const ShopByGender = () => {
  const [loadedImages, setLoadedImages] = useState({});

  useEffect(() => {
    genderCategories.forEach(({ img }) => {
      const image = new Image();
      image.src = img;
      image.onload = () => {
        setLoadedImages((prev) => ({ ...prev, [img]: true }));
      };
    });
  }, []);

  return (
    <div className="py-12 md:px-14 px-8">
      <div className="py-3 text-center">
        <p className="text-color text-3xl heading-font">Shop By Gender</p>
        <p className="text-color cursive-font">
          First-class jewelry for first-class Men, Women & Children.
        </p>
      </div>

      <div className="flex md:flex-row flex-col justify-center items-center md:gap-24 gap-8 mt-5">
        {genderCategories.map(({ label, img, link }) => (
          <div key={label} className="border border-gray-400 shadow shadow-gray-200">
            <Link to={link}>
              {loadedImages[img] ? (
                <img src={img} alt={label} />
              ) : (
                <div className="w-48 h-48 bg-gray-200 animate-pulse"></div> // Placeholder
              )}
            </Link>
            <div className="py-4 px-3 flex justify-between items-center">
              <span className="heading-font underline underline-offset-4">{label}</span>
              <Link
                to={link}
                className="cursive-font dkraj-button-color text-black font-semibold text-sm hover:bg-white hover:text-black px-4 py-2 border hover:border-black"
              >
                Explore More
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(ShopByGender);
