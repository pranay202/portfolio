import React from "react";
import { MdLocalShipping, MdLocationOn, MdOutlineAccessTime } from "react-icons/md";

const DeliveryDetails = () => {
  return (
    <div className="bg-[#F9F7F5] min-h-screen font-sans py-12 px-6 md:px-20 lg:px-32 pt-24 md:pt-44">
      {/* Title */}
      <h1 className="heading-font text-3xl md:text-5xl font-bold text-[#232222] mb-12 text-center">
        Delivery Details
      </h1>

      {/* Content Section */}
      <div className="cursive-font text-[#555555] leading-relaxed text-lg space-y-12">
        {/* Shipping & Delivery */}
        <section className="flex flex-col md:flex-row gap-8 items-start">
          <MdLocalShipping size={50} className="text-[#b87253] flex-shrink-0" />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              Shipping & Delivery
            </h2>
            <p className="cursive-font">
              Orders may currently only be delivered to addresses within Qatar. The Order
              delivery methods which are currently available are set out below. However,
              we constantly strive to improve customer experience and may introduce
              additional delivery or collection methods across our shopping channels.
            </p>
            <p className="cursive-font">
              The following options are available for delivery to your requested address
              in the State of Qatar:
            </p>
            <ul className="cursive-font list-disc list-inside mt-4 space-y-2">
              <li>5-7 working days for delivery to all Qatar addresses.</li>
              <li>
                Free delivery for orders above <strong>500 QAR</strong>.
              </li>
              <li>
                <strong>10 QAR</strong> for orders under <strong>500 QAR</strong>.
              </li>
            </ul>
            <p className="cursive-font mt-8">
            Orders placed outside of our working hours (9am-6pm), after the cut-off time, on Fridays, and/or on any Qatar public holidays, will be deemed placed on the first Qatari working day following the Order's submission. Delivery timelines are estimates, order delivery may face delays during promotional activity, sale season and bank holidays. We reserve the right to impose a re-delivery charge where your Order is not accepted at the address supplied to us on the confirmed date of delivery.
            </p>
          </div>
        </section>

        {/* General Delivery Conditions */}
        <section className="flex flex-col md:flex-row gap-8 items-start">
          <MdOutlineAccessTime
            size={50}
            className="text-[#b87253] flex-shrink-0"
          />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              General Delivery Conditions
            </h2>
            <p className="cursive-font">
              Delivery timelines are estimates only and start from Order
              confirmation. However, if we have not delivered your order within 15 days
              of order confirmation, we will provide you with a full refund. We are not
              responsible for delivery failures due to reasons outside our control or
              where you are unavailable to accept delivery.
            </p>
          </div>
        </section>

        {/* Pre-Order Delivery */}
        <section className="flex flex-col md:flex-row gap-8 items-start">
          <MdLocationOn size={50} className="text-[#b87253] flex-shrink-0" />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              Pre-Order Delivery
            </h2>
            <p className="cursive-font">
              Delivery times for pre-orders depend on the expected release date as
              indicated on the product page. These are separate from regular delivery
              timelines.
            </p>
          </div>
        </section>

        {/* Address Changes & Tracking */}
        <section className="flex flex-col md:flex-row gap-8 items-start">
          <MdLocalShipping size={50} className="text-[#b87253] flex-shrink-0" />
          <div>
            <h2 className="heading-font text-2xl font-semibold text-[#232222] mb-4">
              Address Changes & Tracking
            </h2>
            <p className="cursive-font">
              If your order has not been dispatched, our Customer Care team can assist
              with changes to your preferred delivery date or address. A tracking number
              will be provided via SMS once your order is confirmed.
            </p>
            <p className="cursive-font mt-4">
              For tracking, contact our customer care team at:
            </p>
            <ul className="cursive-font list-disc list-inside mt-2 space-y-2">
              <li>
                <strong>Phone:</strong> <span className="philosopher-font">[+97451054400]</span> (Charges may apply)
              </li>
              <li>
                <strong>Email:</strong> customercare@dkrajjewels.com
              </li>
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DeliveryDetails;
