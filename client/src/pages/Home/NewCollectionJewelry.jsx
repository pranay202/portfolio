import React, { memo, useEffect, useState } from "react";
import { Link } from "react-router-dom";

const mediaAssets = {
  video: "/assets/beach.mp4",
  image: "/assets/Home/mop.webp",
};

const NewCollectionJewelry = () => {
  const [cachedMedia, setCachedMedia] = useState({ videoLoaded: false, imageLoaded: false });

  useEffect(() => {
    // Preload Video
    const video = document.createElement("video");
    video.src = mediaAssets.video;
    video.onloadeddata = () => setCachedMedia((prev) => ({ ...prev, videoLoaded: true }));
    video.onerror = () => console.error("Error loading video:", mediaAssets.video);

    // Preload Image
    const img = new Image();
    img.src = mediaAssets.image;
    img.onload = () => setCachedMedia((prev) => ({ ...prev, imageLoaded: true }));
    img.onerror = () => console.error("Error loading image:", mediaAssets.image);
  }, []);

  return (
    <div className="relative overflow-hidden">      {/* Video Background */}
      {cachedMedia.videoLoaded ? (
        <video autoPlay loop muted playsInline preload="auto" className="absolute inset-0 w-full h-full object-cover z-0">
        <source src={mediaAssets.video} type="video/mp4" />
        Your browser does not support the video tag.
      </video>      
      ) : (
        <div className="absolute inset-0 bg-gray-900 animate-pulse"></div>
      )}

      {/* Overlay to darken the video */}
      <div className="absolute inset-0 bg-black opacity-10 z-5"></div>

      <div className="relative z-10 my-6 md:px-16 px-8 py-8">
        <div className="md:mb-10 mb-5 md:pl-8 pl-4 text-center">
          <p className="heading-font md:text-4xl text-xl text-white">New Collection Jewelry</p>
          <p className="cursive-font mt-2 md:text-base text-sm text-white">
            Discover the best of the best jewelleries of DKRAJ
          </p>
        </div>

        <div className="grid md:grid-cols-2 grid-cols-1 md:gap-1 gap-6 md:px-16">
          <div className="flex justify-center">
            {cachedMedia.imageLoaded ? (
              <img
                src={mediaAssets.image}
                className="md:h-[24em] h-[16em] rounded-sm"
                alt="Mother of Pearl Jewelry"
                //loading="lazy"
              />
            ) : (
              <div className="md:h-[24em] h-[16em] w-full bg-gray-300 animate-pulse rounded-sm"></div>
            )}
          </div>
          <div className="flex flex-col items-center md:pt-14 pt-3">
            <p className="heading-font text-white text-left md:w-10/12 md:text-2xl text-lg">
              Mother of Pearl (MOP)
            </p>
            <div className="border-t border-gray-800 w-10/12 mt-3"></div>
            <p className="greatvibes-font md:px-12 text-md text-white mt-4">
              A true symbol of grace, our Mother of Pearl jewelry offers a unique blend of soft lustre and subtle elegance.
              Perfect for any occasion, these pieces bring a touch of sophistication and timeless beauty, effortlessly enhancing your look.
            </p>
            <div className="flex items-center justify-start w-full md:px-12">
              <Link
                to="/shop/mop"
                className="heading-font dkraj-button-color font-semibold bg-black mt-8 text-md border text-black rounded-md hover:text-black hover:bg-white px-20 py-3"
              >
                Know More
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(NewCollectionJewelry);
