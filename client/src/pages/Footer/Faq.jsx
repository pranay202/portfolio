import React, { useState, useRef, useEffect } from "react";
import {
  FaQuestionCircle,
  FaExchangeAlt,
  FaFileContract,
} from "react-icons/fa";
import { useLocation } from "react-router-dom";

const faqData = [
  {
    question: "What is your return policy?",
    answer:
      "You can return the product unused and in the same condition as received, in its original packaging, along with the invoice for a refund. We shall process the refund after the product along with the receipt of the product is received at our location in unused condition and failing which refund may not be possible. Please refer to Return policy for details. For International Orders, please check the International Order section under Return policy.",
  },
  {
    question: "How can I clean my jewelry?",
    answer:
      "Wash your jewellery with warm water and a gentle colourless and fragrance-free liquid soap. Mix 1 teaspoon dishwashing liquid and 1 cup warm water. Soap for woollens or even a gentle hand soap with no moisturiser, antiseptic or harsh chemicals should work well. Use a cloth or soft bristled brush to help get grime out of crevices.",
  },
  {
    question: "The product that I received was damaged. What do I do?",
    answer:
      "We are sorry for the inconvenience caused. Please contact us on our email or WhatsApp account and we will raise a pickup request and refund the amount of the product.",
  },
  {
    question: "How long does shipping takes?",
    answer:
      "Domestic orders normally arrive within 3-7 days of shipping, unless stocks last.International orders normally arrive within 3-4 weeks of shipping. Please note that these orders has a lot of documentation attached and need to pass through customs clearance, shipping services, potential delivery issues, and shipping prohibited items all impact delivery speed for international shipping for final delivery, which can occasionally cause additional delays. Please note that shipping delays will occur if you provide an incorrect address. If your package is returned to our facility due to a shipping error, we’ll reach out to you via the email address provided with your shipping information. If we don’t get a response within 5 business days, we hold the right to refund your order excluding the shipping cost.",
  },
  {
    question: "Questions on Cash On Delivery (COD)",
    answer:
      "Cash on Delivery is available for selected regions. Please check availability at checkout.",
  },
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);

  // Refs for sections
  const termsRef = useRef(null);
  const returnsRef = useRef(null);

  const location = useLocation();

  useEffect(() => {
    // Scroll to section based on location hash
    if (location.hash === "#terms") {
      termsRef.current.scrollIntoView({ behavior: "smooth" });
    } else if (location.hash === "#returns") {
      returnsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-[#F9F7F5] min-h-screen font-sans md:pt-32 pt-14">
      {/* Hero Section */}
      {/* <div className="bg-gradient-to-r from-[#B87253] to-[#EBA385] text-white py-16 px-6 md:px-20 lg:px-32 text-center">
        <h1 className="text-5xl font-bold mb-4">Help Center</h1>
        <p className="text-lg">Everything you need to know about our services and policies.</p>
      </div> */}

      {/* FAQ Section */}
      <section className="py-16 px-6 md:px-20 lg:px-32">
        <div className="text-center mb-12">
          <FaQuestionCircle className="text-[#B87253] text-5xl mx-auto mb-4" />
          <h2 className="heading-font text-2xl md:text-4xl font-bold text-[#232222]">
            Frequently Asked Questions
          </h2>
          <p className="cursive-font text-[#555555] mt-2">
            Quick answers to common questions.
          </p>
        </div>

        {/* <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faqData.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all"
            >
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="cursive-font text-sm md:text-lg font-semibold text-[#232222]">
                  {faq.question}
                </h3>
                <span className="text-[#B87253]">
                  {openIndex === index ? "-" : "+"}
                </span>
              </div>
              {openIndex === index && (
                <p className="cursive-font text-sm md:text-md mt-4 text-[#555555]">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div> */}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all 
                overflow-hidden ${isOpen ? "max-h-[400px]" : "max-h-[90px]"}`}
                style={{ minHeight: "90px" }}
              >
                <div
                  className="flex justify-between items-center cursor-pointer"
                  onClick={() => toggleFAQ(index)}
                >
                  <h3 className="cursive-font text-sm md:text-lg font-semibold text-[#232222]">
                    {faq.question}
                  </h3>
                  <span className="text-[#B87253] text-lg font-bold">
                    {isOpen ? "-" : "+"}
                  </span>
                </div>
                <div
                  className={`transition-all mt-4 ${
                    isOpen ? "opacity-100" : "opacity-0 h-0"
                  }`}
                >
                  <p className="cursive-font text-sm md:text-md text-[#555555]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Returns and Cancellations Section */}
      <section
        ref={returnsRef}
        className="bg-[#F0EDE5] py-16 px-6 md:px-20 lg:px-32"
      >
        <div className="text-center mb-8">
          <FaExchangeAlt className="text-[#B87253] text-5xl mx-auto mb-4" />
          <h2 className="heading-font text-2xl md:text-4xl font-bold text-[#232222]">
            Returns & Cancellations
          </h2>
        </div>
        <div className="cursive-font text-[#555555] leading-relaxed space-y-8">
          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Online Returns
            </h3>
            <p>
              We offer a “no questions asked” free-returns policy which allows
              you to return delivered items to us for any reason up to 10 days
              after the delivery of your Order, free of charge.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              General Conditions Applicable to Returns
            </h3>
            <ul className="list-disc list-inside">
              <li>
                Items must be unaltered, unused, and in full sellable condition
                (same condition in which they were received from us or our
                agents).
              </li>
              <li>
                Items must be in original packaging with all the labels, tags,
                and instructions intact. Authenticity cards, where provided,
                should also be returned.
              </li>
              <li>
                Returns must be accompanied by the original Order confirmation.
              </li>
              <li>Earrings, Nose pins, and Anklets cannot be returned.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Returns Process
            </h3>
            <p>
              Items can be returned by arranging collection from your delivery
              address in Qatar by following the steps below:
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Refund Process
            </h3>
            <p>
              Refunds will only be processed after the returned items have been
              approved. Upon approval:
            </p>
            <ul className="list-disc list-inside">
              <li>
                The full approved refund amount will be credited to the
                customer's DKRAJ account and can be utilized for future
                purchases on DKRAJ only.
              </li>
              <li>
                The approved refund amount will not be paid in cash or
                transferred to the customer’s bank account.
              </li>
              <li>
                Store credit is valid for a lifetime without any expiry date.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Damaged Goods and Incorrectly Fulfilled Orders
            </h3>
            <ul className="list-disc list-inside">
              <li>
                If you receive an item that is damaged or not the product you
                ordered, the item needs to be returned back to the delivery
                agent at the time of delivery itself.
              </li>
              <li>
                If unavailable at delivery, inform us within 2 days with proof
                for refund eligibility.
              </li>
              <li>
                Refunds exclude original delivery charges, cash-handling fees,
                taxes, and duties. Replacements may be available depending on
                stock.
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Non-Returnable Items
            </h3>
            <p>Earrings, Nose pins, and Anklets cannot be returned.</p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Gifted Items
            </h3>
            <p>
              Gifted items and items in gift orders can only be returned with a
              refund in the form of DKRAJ store credit to the purchaser of the
              gift.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Pre-Order Items
            </h3>
            <p>
              Returns are available within 10 days of receiving the order. All
              refunds for any pre-order items will be refunded as store credit
              only. Please contact our Customer Service team for questions or
              concerns.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Exchanges
            </h3>
            <p>
              We are not currently able to offer Exchanges. Instead, all items
              should follow the returns process, and a new Order placed for the
              replacement items.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-[#232222] mb-2">
              Customer Support
            </h3>
            <p>
              We pride ourselves on the highest quality, luxury products at
              DKRAJ. If your product is damaged or has a fault, please contact
              our customer care team from 9am-6pm at{" "}
              <a href="tel:+919591791000" className="text-[#B87253]">
                +919591791000
              </a>{" "}
              (charges may apply) or email us at{" "}
              <a href="mailto:contact@dkraj.com" className="text-[#B87253]">
                contact@dkraj.com
              </a>
              .
            </p>
          </div>

          <p className="text-sm italic text-[#555555] mt-6">
            We reserve the right to monitor returns and refuse orders from
            customers with excessive return levels. This does not affect your
            rights under Qatar law.
          </p>
        </div>
      </section>

      {/* Terms and Conditions Section */}
      <section ref={termsRef} className="py-16 px-6 md:px-20 lg:px-32">
        <div className="text-center mb-8">
          <FaFileContract className="text-[#B87253] text-5xl mx-auto mb-4" />
          <h2 className="heading-font text-2xl md:text-4xl font-bold text-[#232222]">
            Terms and Conditions
          </h2>
        </div>
        <div className="cursive-font text-sm text-justify md:text-lg text-[#555555] leading-relaxed space-y-4">
          <p>
            By accessing or using this website, you agree to comply with and be
            bound by the following terms and conditions. Please read them
            carefully before making any purchase or using our services.
          </p>
          <h3 className="font-bold text-[#B87253]">1. Product Information</h3>
          <p>
            All products displayed on this website are subject to availability.
            While we strive to ensure accuracy, product descriptions, images,
            and pricing may contain errors. We reserve the right to correct any
            inaccuracies or omissions without prior notice.
          </p>
          <h3 className="font-bold text-[#B87253]">2. Pricing and Payments</h3>
          <p>
            Prices listed on the website are subject to change without prior
            notice. All payments must be made through the available payment
            methods. Orders will only be processed once payment is successfully
            received.
          </p>
          <h3 className="font-bold text-[#B87253]">3. Shipping and Delivery</h3>
          <p>
            We aim to dispatch your orders promptly. However, delivery times may
            vary depending on location and unforeseen circumstances. Customers
            are responsible for providing accurate shipping details. We are not
            liable for delays caused by third-party carriers.
          </p>
          <h3 className="font-bold text-[#B87253]">4. Returns and Refunds</h3>
          <p>
            Returns are accepted within 7 days of receiving the product,
            provided the item is unused and in its original packaging. Refunds
            will be processed after the product passes quality checks. Custom or
            personalized orders are non-refundable.
          </p>
          <h3 className="font-bold text-[#B87253]">5. Intellectual Property</h3>
          <p>
            All content on this website, including text, images, and designs, is
            the property of DKRAJ Jewels and is protected by copyright laws.
            Unauthorized use of any material is strictly prohibited.
          </p>
          <h3 className="font-bold text-[#B87253]">
            6. Limitation of Liability
          </h3>
          <p>
            We are not liable for any indirect, incidental, or consequential
            damages arising from the use of this website or its products. Our
            maximum liability is limited to the amount paid for the purchased
            product.
          </p>
          <h3 className="font-bold text-[#B87253]">7. Modifications</h3>
          <p>
            We reserve the right to modify these terms and conditions at any
            time without prior notice. It is your responsibility to review this
            page periodically for updates.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <div className="border bg-[#F0EDE5] text-black py-10 px-6 md:px-20 lg:px-32 text-center shadow-xl mb-14">
        <h2 className="heading-font text-2xl md:text-4xl font-bold mb-4">
          Need More Help?
        </h2>
        <p className="cursive-font text-sm md:text-lg mb-6">
          Feel free to reach out to our support team for assistance.
        </p>
        <a
          href="https://wa.me/919591791000"
          target="_blank"
          rel="noopener noreferrer"
          className="heading-font bg-white text-[#B87253] px-6 py-3 rounded-lg shadow-md hover:bg-[#F0EDE5] transition-all"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
};

export default Faq;
