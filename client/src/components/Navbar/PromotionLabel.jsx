import React from 'react';
import Marquee from 'react-fast-marquee';

export const PromotionLabel = ({ text }) => {
    return (
        // Container div with background color, hidden on mobile, flex on medium screens and larger
        <div className='login-bar md:flex hidden text-base font-dark text-black py-2'>
            {/* Paragraph element for displaying the text centered */}
            <Marquee className='text-center text-sm w-full'>{text}</Marquee>
        </div>
    );
};
