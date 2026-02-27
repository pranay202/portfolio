import React, { useState, useEffect } from 'react';

const credibilityBoxes = {
    shipping: {
        heading: "100% Certified & Free Shipping",
        desc: "Our jewelry always comes with a certificate of authentication.",
        img: 'assets/images/credibility/shippingBlack.webp'
    },
    moneyback: {
        heading: "15 Days Money-Back",
        desc: "Get 100% refund if you don't like our jewelry.",
        img: 'assets/images/credibility/moneyBackBlack.webp'
    },
    exchange: {
        heading: "Lifetime Exchange",
        desc: "Exchange your old designs anytime you want an upgrade ( Valid for Diamond collections only ).",
        img: 'assets/images/credibility/lifeTimeExchangeBlack.webp'
    },
    warranty: {
        heading: "One Year Warranty",
        desc: "If your jewelry has a defect, we will fix it.",
        img: 'assets/images/credibility/warrantyBlack.webp'
    }
};

// Preload images and cache them
const preloadImages = (setLoadedImages) => {
    Object.values(credibilityBoxes).forEach(({ img }) => {
        const image = new Image();
        image.src = img;
        image.onload = () => {
            setLoadedImages(prev => ({ ...prev, [img]: true }));
        };
    });
};

export const CredibilityBoxes = () => {
    const [loadedImages, setLoadedImages] = useState({});

    useEffect(() => {
        preloadImages(setLoadedImages);
    }, []);

    return (
        <>
            {/* Desktop View */}
            <div className='highlists-bg bg-gray-100 md:flex hidden flex-col items-center py-16'>
                <div className='flex justify-center items-center gap-64 pr-32'>
                    {["shipping", "exchange"].map((key) => (
                        <div key={key} className='w-2/6 h-32 flex items-center gap-5 rounded-md'>
                            {loadedImages[credibilityBoxes[key].img] ? (
                                <img src={credibilityBoxes[key].img} className='w-32' alt={credibilityBoxes[key].heading} loading="lazy" />
                            ) : (
                                <div className='w-32 h-24 bg-gray-200 animate-pulse rounded-md'></div>
                            )}
                            <div className='flex flex-col justify-center'>
                                <p className='heading-font text-xl font-semibold'>{credibilityBoxes[key].heading}</p>
                                <p className='para-font text-sm'>{credibilityBoxes[key].desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='flex justify-center items-center gap-64 pl-32'>
                    {["moneyback", "warranty"].map((key) => (
                        <div key={key} className='w-2/6 h-32 flex items-center gap-5 rounded-md'>
                            {loadedImages[credibilityBoxes[key].img] ? (
                                <img src={credibilityBoxes[key].img} className='w-28' alt={credibilityBoxes[key].heading} loading="lazy" />
                            ) : (
                                <div className='w-28 h-24 bg-gray-200 animate-pulse rounded-md'></div>
                            )}
                            <div className='flex flex-col justify-center'>
                                <p className='heading-font text-xl font-semibold'>{credibilityBoxes[key].heading}</p>
                                <p className='para-font text-sm'>{credibilityBoxes[key].desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Mobile View */}
            <div className='bg-gray-100 md:hidden flex flex-col gap-6 justify-center py-14 px-4'>
                {["shipping", "exchange", "moneyback", "warranty"].map((key, index) => (
                    <div key={index} className='flex'>
                        <div className='h-32 grid grid-cols-2 gap-1 rounded-md'>
                            {index % 2 === 0 ? (
                                <>
                                    <div className='heading-font flex justify-start items-center'>
                                        {loadedImages[credibilityBoxes[key].img] ? (
                                            <img src={credibilityBoxes[key].img} className='w-28' alt={credibilityBoxes[key].heading} loading="lazy" />
                                        ) : (
                                            <div className='w-28 h-24 bg-gray-200 animate-pulse rounded-md'></div>
                                        )}
                                    </div>
                                    <div className='flex flex-col justify-center'>
                                        <p className='heading-font font-semibold'>{credibilityBoxes[key].heading}</p>
                                        <p className='para-font text-sm'>{credibilityBoxes[key].desc}</p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className='flex flex-col justify-center'>
                                        <p className='heading-font font-semibold'>{credibilityBoxes[key].heading}</p>
                                        <p className='para-font text-sm'>{credibilityBoxes[key].desc}</p>
                                    </div>
                                    <div className='flex justify-end items-center'>
                                        {loadedImages[credibilityBoxes[key].img] ? (
                                            <img src={credibilityBoxes[key].img} className='w-28' alt={credibilityBoxes[key].heading} loading="lazy" />
                                        ) : (
                                            <div className='w-28 h-24 bg-gray-200 animate-pulse rounded-md'></div>
                                        )}
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default CredibilityBoxes;
