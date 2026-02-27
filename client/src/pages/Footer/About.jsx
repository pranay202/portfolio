import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const About = () => {
  const textVariant = {
    hidden: { x: -100, opacity: 0 },
    visible: { x: 0, opacity: 1 },
  };

  const imageVariant = {
    hidden: { x: 100, opacity: 0 },
    visible: { x: 0, opacity: 1 },
  };

  return (
    <div className="bg-[#f9f7f5] py-10 px-6 md:px-20 lg:px-40 pt-36 md:pt-48 overflow-x-hidden">
      <div className="heading-font text-4xl text-center font-semibold text-[#b87253] mb-14">
        <h1>About DKRAJ</h1>
      </div>

      {/* Section: Our Legacy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          variants={textVariant}
        >
          <h2 className="text-2xl font-bold mb-4 heading-font text-[#b87253]">
            Our Legacy
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed para-font text-justify">
            The history of DKRAJ Jewels goes back to the 1940s, when our
            forefather, the late Shri Suraj Mal ji and late Shri Ram Mohan ji
            started a jewellery firm named Suraj Mal Ram Mohan Saraf in 1943 in
            Ganz Bazar Moradabad, Uttar Pradesh - also known as the Brass City
            of India. Our forefathers' unwavering focus on delivering ornaments
            of the finest quality to our customers earned their trust and
            confidence, and the firm became renowned for its exquisite jewellery
            and impeccable craftsmanship.
            <br />
            <br />
            The business was later taken over by his son Mr. Mahavir Prasad
            Agarwal, who, with his artistic eye for detail and love for
            aesthetic designs, carried the venture forward. This legacy and
            culture were deep in his sons; however, time required sacrifices,
            and they aimed for higher studies. Now, here comes the young
            generation to revive their roots and treasure. The untimely demise
            of their daughter-in-law’s late father Shri Dinesh Kumar Agarwal
            finally led to DKRAJ’s formation. Inspired by him and the dedication
            of our forefathers, we found a passion reignited in our hearts, and
            we promised ourselves that their legacy would live on, while we
            embarked upon a journey to create a path-breaking enterprise.
          </p>
        </motion.div>
        <motion.div
          className="flex justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          variants={imageVariant}
        >
          <img
            src="/assets/About/about-1.jpg"
            alt="Our Legacy"
            className="rounded-lg shadow-lg object-cover w-full max-w-md h-auto mx-auto"
          />
        </motion.div>
      </div>

      {/* Section: About DKRAJ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mb-16">
        <motion.div
          className="flex justify-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          variants={textVariant}
        >
          <img
            src="/assets/About/about-2.jpg"
            alt="About DKRAJ"
            className="rounded-lg shadow-lg object-cover w-full max-w-md h-96 mx-auto"
          />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.5 }}
          transition={{ duration: 0.8 }}
          variants={imageVariant}
        >
          <h2 className="text-2xl font-bold mb-4 heading-font text-[#b87253]">
            About DKRAJ
          </h2>
          <p className="text-gray-700 text-lg leading-relaxed para-font text-justify">
            DKRAJ was formed by Mrs. Ayushi Agarwal to keep her father, Shri
            Dinesh Kumar Agarwal’s memory alive, and to honour what he believed
            in. The untimely demise of our late father-in-law Shri Dinesh Kumar
            Agarwal finally led to DKRAJ’s formation. Her husband, Mr. Raghav
            Jindal, decided to uphold our forefathers' legacy by going the extra
            mile. We aim to take this jewellery venture beyond borders by
            showcasing our Indian craftsmanship and its jewels internationally,
            and by bringing the elegant and artistic beauty of jewels from other
            countries to India.
            <br />
            <br />
            Our axiom is to provide an exuberant and timeless choice of
            jewellery products in everyone’s budget. We are harnessing
            unparalleled beauty to create perfect and personalised pieces of
            jewellery, which are precious in every sense of the word.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
