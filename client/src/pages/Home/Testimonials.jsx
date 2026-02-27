import React, { useMemo } from 'react';
import { FaInstagram } from 'react-icons/fa';
import Marquee from 'react-fast-marquee';
import { useNavigate } from 'react-router-dom';

const testimonialsData = [
  {
    text: "Absolutely love my new necklace! It's even more beautiful in person. The craftsmanship is impeccable, and it adds a perfect touch to any outfit. Highly recommend!",
    user: "Sanjana Saxena",
  },
  {
    text: "The earrings are simply gorgeous! They are lightweight and comfortable to wear all day. The sparkle is incredible, and they really catch the light beautifully. So happy I bought them!",
    user: "Mansi Agarwal",
  },
  {
    text: "The quality of the bracelet is outstanding. It's so well-made and durable. I've received so many compliments from friends and family, and it has quickly become my favorite piece of jewelry!",
    user: "Riddhima Taneja",
  },
  {
    text: "This ring is stunning and fits perfectly. The design is unique and elegant. Couldn't be happier with my purchase. It was a great experience from start to finish!",
    user: "Ragini Vadra",
  },
  {
    text: "I'm in love with my new anklet. It's delicate yet sturdy, and it adds a lovely charm to my summer outfits. The customer service was also exceptional. Thank you!",
    user: "Annapurni Subramaniyam",
  },
];

const Testimonials = React.memo(() => {
  const navigate = useNavigate();
  const testimonials = useMemo(() => testimonialsData, []);

  return (
    <div className="w-full flex flex-col items-center py-10">
      <div className="text-center mb-4">
        <h2 className="heading-font text-3xl font-semibold text-gray-800">Testimonials</h2>
        <p className="cursive-font mt-2 text-base text-gray-600 px-6 md:px-0">
          Hear what our customers have to say about our exquisite jewelry.
        </p>
      </div>
      
      <Marquee speed={50} pauseOnHover>
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="cursor-pointer w-[20em] md:w-[28em] mx-3 md:mx-6 my-6 p-6 md:p-8 bg-white rounded-lg shadow-lg shadow-gray-300"
          >
            <div className="text-center">
              <div className="flex justify-center items-center mb-4">
                <FaInstagram size={25} className="text-gray-800" />
                <h3 className="heading-font ml-2 text-xl font-semibold">Instagram</h3>
              </div>
              <p className="heading-font text-gray-700 mb-2 text-sm md:text-base">
                {testimonial.text}
              </p>
              <p className="para-font text-gray-500">- {testimonial.user}</p>
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
});

export default Testimonials;
