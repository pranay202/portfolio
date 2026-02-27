import React, { useContext, useEffect, useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { MdEdit, MdDelete } from "react-icons/md";
import { Modal, Checkbox } from "@mui/material";
import { RxCross2 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import {
  addAddress,
  getAddresses,
  updateAddress,
  deleteAddress,
} from "../../actions/addresActions";
import { useLocation, useNavigate } from "react-router-dom";
import { Country, State, City } from "country-state-city";
import { PhoneNumberUtil, PhoneNumberType } from "google-libphonenumber";
import SelectAddressModal from "./SelectAddressModal";
import { CurrencyContext } from "../../context/CurrencyContext";
import toast from "react-hot-toast";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

export const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);

  const { addresses } = useSelector((state) => state.address);
  const {
    cartItems,
    totalCartPrice,
    afterDiscountCartPrice,
    discount,
    _id,
    cartDeliveryPrice,
  } = location.state || {};

  const [openViewAddress, setOpenViewAddress] = useState(false);
  const [openEditAddress, setOpenEditAddress] = useState(false);
  const [openAddAddress, setOpenAddAddress] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [isAddressSelected, setIsAddressSelected] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobileNo: "",
    country: "",
    state: "",
    city: "",
    pincode: "",
    address: "",
    landmark: "",
  });
  const [countries, setCountries] = useState([]);
  // const [states, setStates] = useState([]);
  // const [cities, setCities] = useState([]);
  const [errors, setErrors] = useState({});
  const { currencySymbol } = useContext(CurrencyContext);

  // Fetch countries on component mount
  useEffect(() => {
    setCountries(Country.getAllCountries());
    dispatch(getAddresses());
  }, [dispatch]);

  const resetFormData = () => {
    setFormData({
      name: "",
      mobileNo: "",
      country: "",
      state: "",
      city: "",
      pincode: "",
      address: "",
      landmark: "",
    });
    setErrors({});
  };

  const closeModal = () => setShowModal(false);

  const handleOpenViewAddress = (address) => {
    setSelectedAddress(address);
    setOpenViewAddress(true);
  };

  const handleCloseViewAddress = () => setOpenViewAddress(false);

  // const handleOpenEditAddress = (address) => {
  //   setSelectedAddress(address);
  //   setFormData({
  //     ...address,
  //     state: address.state,
  //     city: address.city,
  //     mobileNo: address.mobileNo.replace(/\+\d+/g, "")
  //   });
  //   setStates(State.getStatesOfCountry(address.country));
  //   setCities(City.getCitiesOfState(address.country, address.state));
  //   setOpenEditAddress(true);
  // };

  const handleOpenEditAddress = (address) => {
    setSelectedAddress(address);

    try {
      // Fetch country details using the ISO code instead of name
      const countryDetails = Country.getCountryByCode(address.country); // Use ISO code directly

      // If country exists, extract the phone code
      const countryCode = countryDetails
        ? `+${countryDetails.phonecode}`
        : null;
      console.log("Country Code:", countryCode); // Debugging output

      // Remove the country code if it matches the start of the mobile number
      let mobileNoWithoutCountryCode = address.mobileNo;
      if (countryCode && address.mobileNo.startsWith(countryCode)) {
        mobileNoWithoutCountryCode = address.mobileNo
          .slice(countryCode.length)
          .trim();
      }

      setFormData({
        ...address,
        state: address.state,
        city: address.city,
        mobileNo: mobileNoWithoutCountryCode,
      });

      // setStates(State.getStatesOfCountry(address.country));
      // setCities(City.getCitiesOfState(address.country, address.state));
      setOpenEditAddress(true);
    } catch (error) {
      console.error("Error removing country code:", error);
    }
  };

  const handleCloseEditAddress = () => setOpenEditAddress(false);

  const handleOpenAddAddress = () => {
    resetFormData();
    setOpenAddAddress(true);
    setIsAddressSelected(true); // Enable gift card section
  };

  const handleCloseAddAddress = () => setOpenAddAddress(false);

  const handleCountryChange = (e) => {
    const countryCode = e.target.value;
    const selectedCountry = countries.find(
      (country) => country.isoCode === countryCode
    );

    const countryDialCode = selectedCountry ? selectedCountry.phonecode : "";

    setFormData({
      ...formData,
      country: countryCode,
      state: "",
      city: "",
      // mobileNo: "", // Pre-fill mobileNo with country code
    });

    // setStates(State.getStatesOfCountry(countryCode));
    // setCities([]);
  };

  // const handleStateChange = (e) => {
  //   const stateCode = e.target.value;
  //   setFormData({ ...formData, state: stateCode, city: "" });
  //   setCities(City.getCitiesOfState(formData.country, stateCode));
  // };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    let error = { ...errors };

    if (
      name === "mobileNo" &&
      (!/^[0-9]{10}$/.test(value) || value.length > 15)
    ) {
      error[name] = "Mobile number must be exactly 15 digits.";
    } else {
      delete error[name];
    }

    setErrors(error);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // const handleValidation = () => {
  //   let valid = true;
  //   let errors = {};

  //   // Validate Name
  //   if (!formData.name.trim()) {
  //     errors.name = "Name is required.";
  //     valid = false;
  //   }

  //   // Validate Mobile Number
  //   if (!formData.mobileNo.trim()) {
  //     errors.mobileNo = "Mobile number is required.";
  //     valid = false;
  //   } else if (
  //     !validatePhoneNumberByCountry(formData.mobileNo, formData.country)
  //   ) {
  //     errors.mobileNo = "Enter a valid mobile number for the selected country.";
  //     valid = false;
  //   }

  //   // Make Pincode optional
  //   if (
  //     formData.pincode.trim() &&
  //     !validatePincodeByCountry(formData.pincode, formData.country)
  //   ) {
  //     errors.pincode = "Invalid pincode for the selected country.";
  //     valid = false;
  //   }

  //   // Validate Country
  //   if (!formData.country) {
  //     errors.country = "Country is required.";
  //     valid = false;
  //   }

  //   // Validate State
  //   if (!formData.state) {
  //     errors.state = "State is required.";
  //     valid = false;
  //   }

  //   // Validate City
  //   // if (!formData.city) {
  //   //   errors.city = "City is required.";
  //   //   valid = false;
  //   // }

  //   // Validate Address
  //   if (!formData.address.trim()) {
  //     errors.address = "Address is required.";
  //     valid = false;
  //   }

  //   setErrors(errors);
  //   return valid;
  // };

  const handleValidation = () => {
    // Name
    if (!formData.name.trim()) {
      toast.error("Name is required.");
      return false;
    }
    if (!formData.landmark.trim()) {
      toast.error("landmark is required.");
      return false;
    }

    // Mobile Number
    if (!formData.mobileNo.trim()) {
      toast.error("Mobile number is required.");
      return false;
    } else if (
      !validatePhoneNumberByCountry(formData.mobileNo, formData.country)
    ) {
      toast.error("Enter a valid mobile number for the selected country.");
      return false;
    }

    // Optional Pincode
    if (
      formData.pincode.trim() &&
      !validatePincodeByCountry(formData.pincode, formData.country)
    ) {
      toast.error("Invalid pincode for the selected country.");
      return false;
    }

    // Country
    if (!formData.country) {
      toast.error("Country is required.");
      return false;
    }

    // State
    if (!formData.state) {
      toast.error("State is required.");
      return false;
    }

    // Address
    if (!formData.address.trim()) {
      toast.error("Address is required.");
      return false;
    }

    // ✅ All validations passed
    return true;
  };

  const validatePincodeByCountry = (pincode, countryCode) => {
    const countryPincodeRules = {
      IN: /^[1-9][0-9]{5}$/, // India: 6-digit codes starting from 1-9
      US: /^\d{5}(-\d{4})?$/, // USA: 5 digits or ZIP+4
      CA: /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/, // Canada: Alphanumeric (A1A 1A1)
      GB: /^([A-Za-z][A-Za-z0-9]{1,3}) ?(\d[A-Za-z]{2})$/, // UK: Alphanumeric
      AU: /^\d{4}$/, // Australia: 4-digit codes
      DE: /^\d{5}$/, // Germany: 5-digit codes
      FR: /^\d{5}$/, // France: 5-digit codes
      IT: /^\d{5}$/, // Italy: 5-digit codes
      ES: /^\d{5}$/, // Spain: 5-digit codes
      RU: /^\d{6}$/, // Russia: 6-digit codes
      BR: /^\d{5}-\d{3}$/, // Brazil: 5 digits, dash, 3 digits
      ZA: /^\d{4}$/, // South Africa: 4-digit codes
      CN: /^\d{6}$/, // China: 6-digit codes
      JP: /^\d{3}-\d{4}$/, // Japan: 3 digits, dash, 4 digits
      QA: /^\d{5}$/, // Qatar: 5-digit codes
      AE: /^\d{5}$/, // United Arab Emirates: 5-digit codes
      SA: /^\d{5}$/, // Saudi Arabia: 5-digit codes
      SG: /^\d{6}$/, // Singapore: 6-digit codes
      MY: /^\d{5}$/, // Malaysia: 5-digit codes
      NZ: /^\d{4}$/, // New Zealand: 4-digit codes
      MX: /^\d{5}$/, // Mexico: 5-digit codes
      NL: /^[1-9][0-9]{3}\s?[A-Za-z]{2}$/, // Netherlands: 4 digits, space, 2 letters
      SE: /^\d{3}\s?\d{2}$/, // Sweden: 5-digit codes (with optional space after 3 digits)
      CH: /^\d{4}$/, // Switzerland: 4-digit codes
      TR: /^\d{5}$/, // Turkey: 5-digit codes
      GR: /^\d{5}$/, // Greece: 5-digit codes
      AR: /^\d{4}$/, // Argentina: 4-digit codes
      TH: /^\d{5}$/, // Thailand: 5-digit codes
      KR: /^\d{5}$/, // South Korea: 5-digit codes
      PH: /^\d{4}$/, // Philippines: 4-digit codes
      ID: /^\d{5}$/, // Indonesia: 5-digit codes
      EG: /^\d{5}$/, // Egypt: 5-digit codes
      PK: /^\d{5}$/, // Pakistan: 5-digit codes
      BD: /^\d{4}$/, // Bangladesh: 4-digit codes
      NG: /^\d{6}$/, // Nigeria: 6-digit codes
      KE: /^\d{5}$/, // Kenya: 5-digit codes
      // Add more countries as needed
    };

    const rule = countryPincodeRules[countryCode];

    // Validate using the rule for the country if it exists
    if (rule) {
      return rule.test(pincode);
    }

    // Default fallback: Validate as a 4-10 digit numeric code
    return /^\d{4,10}$/.test(pincode);
  };

  /**
   * Validate the phone number based on the selected country, including length.
   */
  // Initialize PhoneNumberUtil
  const phoneUtil = PhoneNumberUtil.getInstance();

  const validatePhoneNumberByCountry = (mobileNo, countryCode) => {
    if (!countryCode || !mobileNo.trim()) {
      return false; // Country or number not provided
    }

    try {
      // Parse the phone number for the given country
      const parsedNumber = phoneUtil.parseAndKeepRawInput(
        mobileNo,
        countryCode
      );

      // Validate the parsed phone number for the region
      const isValid = phoneUtil.isValidNumberForRegion(
        parsedNumber,
        countryCode
      );

      console.log("Parsed number:", parsedNumber);
      console.log("Is valid:", isValid);

      return isValid;
    } catch (error) {
      console.error("Phone number validation error:", error.message);
      return false;
    }
  };

  const handleAddAddress = () => {
    if (handleValidation()) {
      const countryDialCode = countries.find(
        (country) => country.isoCode === formData.country
      )?.phonecode;

      // Append the country code to the mobile number
      const mobileNoWithCountryCode = `+${countryDialCode}${formData.mobileNo}`;

      // Create the form data with the mobile number including the country code
      const dataToSend = { ...formData, mobileNo: mobileNoWithCountryCode };

      dispatch(addAddress(dataToSend)); // Send the form data to the backend
      handleCloseAddAddress();
    }
  };

  const handleUpdateAddress = () => {
    if (handleValidation()) {
      const countryDialCode = countries.find(
        (country) => country.isoCode === formData.country
      )?.phonecode;

      // Append the country code to the mobile number
      const mobileNoWithCountryCode = `+${countryDialCode}${formData.mobileNo}`;

      const dataToSend = { ...formData, mobileNo: mobileNoWithCountryCode };

      dispatch(updateAddress(selectedAddress._id, dataToSend)); // Send the updated data
      handleCloseEditAddress();
    }
  };

  const handleDeleteAddress = (addressId) => {
    dispatch(deleteAddress(addressId));
  };

  const handleSelectAddress = (address) => {
    setSelectedAddress(address);
    setIsAddressSelected(true);
  };

  const handlePayment = () => {
    if (!selectedAddress) {
      setShowModal(true);
      return;
    }
    navigate("/payment", {
      state: {
        selectedAddress,
        cartItems,
        totalCartPrice,
        discount,
        afterDiscountCartPrice,
        _id,
        cartDeliveryPrice,
      },
    });
  };

  useEffect(() => {
    if (addresses.length === 1) {
      setSelectedAddress(addresses[0]);
    }
  }, [addresses]);

  return (
    <>
      <div className="min-h-screen md:pt-48 pt-32">
        <div className="flex md:justify-between justify-center lg:flex-row flex-col gap-4">
          <div className="md:w-6/6 w-full mb-12 md:pr-4">
            {/* Select Delivery Address */}
            <div className="mb-3 lg:ml-16 md:mx-8 ml-4">
              <div className="flex items-center">
                <div className="border rounded-full p-2 shadow-xl">
                  <img
                    src="/assets/Checkout/location-1.webp"
                    alt="Location"
                    width={24}
                    height={24}
                  />
                </div>
                <div className="heading-font py-2 px-4 text-[#832729] sm:text-2xl text-lg">
                  SELECT DELIVERY ADDRESS
                </div>
              </div>
              <div className="py-2 px-4 pl-14">
                {addresses.map((address) => (
                  <div
                    key={address._id}
                    className="flex mb-3 items-center border border-[#832729] rounded-lg md:w-[36em] md:2/3 lg:w-3/4 py-4 mr-4 sm:mr-0"
                  >
                    <Checkbox
                      checked={selectedAddress?._id === address._id}
                      onChange={() => handleSelectAddress(address)}
                      sx={{
                        color: "#b87253", // Default (unchecked) color
                        "&.Mui-checked": {
                          color: "#832729", // Checked (tick) color
                        },
                      }}
                    />
                    <button
                      onClick={() => handleOpenViewAddress(address)}
                      className="cursive-font text-sm sm:text-md font-semibold px-2 py-2 sm:w-4/4 lg:w-3/4 text-left"
                    >
                      <p className="cursive-font">{address.name}</p>
                      <p className="cursive-font">
                        {address.address}
                        {", "}
                        {address.city}
                        {" - "}
                        {address.pincode}
                      </p>
                    </button>
                    <span className="w-1/4 flex items-center gap-2 sm:gap-7 justify-center px-3 py-2">
                      <button onClick={() => handleOpenEditAddress(address)}>
                        <MdEdit size={21} className="text-[#832729]" />
                      </button>
                      <button onClick={() => handleDeleteAddress(address._id)}>
                        <MdDelete size={21} className="text-[#832729]" />
                      </button>
                    </span>
                  </div>
                ))}
                <button
                  onClick={handleOpenAddAddress}
                  className="flex heading-font bg-[#e7dcc5] text-[#232222] font-semibold px-8 py-2 rounded-md shadow-md hover:bg-[#b87253] hover:text-white transition mt-4 text-sm border border-[#f6d897] items-center justify-center gap-2"
                >
                  <IoMdAdd size={20} />{" "}
                  <span className="cursive-font">Add a new address</span>
                </button>
              </div>
            </div>

            {/* Select Coupon Code */}
            {!discount ||
            isNaN(discount.discountAmount) ||
            discount.code === null ? null : (
              <div className="mb-3 lg:ml-16 md:mx-8 ml-4">
                <div className="flex items-center">
                  <div className="border rounded-full p-2 shadow-xl">
                    <img
                      src="/assets/Checkout/giftcard.webp"
                      alt="Location"
                      width={24}
                      height={24}
                    />
                  </div>
                  <div className="heading-font py-2 px-4 text-[#832729] sm:text-2xl text-lg">
                    GIFTCARD AND VOUCHERS
                  </div>
                </div>
                <div className="py-2 px-4 pl-14">
                  <div className="flex justify-center items-center border border-[#832729] rounded-lg w-[16em] md:w-[28em] px-6 py-4 shadow-xl bg-gradient-to-b from-[#F9F7F5] to-[#e9d1af] border-opacity-40">
                    <div className="text-center">
                      <h2 className="cursive-font text-sm md:text-lg font-semibold text-[#232222] mb-1">
                        You've Applied
                      </h2>
                      <h1 className="heading-font text-lg md:text-2xl font-extrabold text-[#832729] mb-2 tracking-wide">
                        {discount.code}
                      </h1>
                      <div className="border-2 border-[#832729] bg-white w-[12em] px-4 py-3 rounded-lg mx-auto text-center shadow-md">
                        <h1 className="cursive-font text-md md:text-lg font-semibold text-gray-800">
                          {discount.discountPercentage}% OFF
                        </h1>
                        <p className="cursive-font text-xs md:text-sm text-gray-600 mt-1">
                          On your total purchase
                        </p>
                      </div>
                      <p className="cursive-font text-xs md:text-sm text-[#232222] mt-6">
                        This discount has been successfully applied to your
                        cart. Enjoy your savings and happy shopping!
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="md:w-4/6 w-full lg:w-1/2 right-2 px-4">
            <div className=" h-54 bg-gray-100 md:p-8 p-5 md:mx-0 rounded-lg shadow-md">
              <p className="heading-font text-[#832729] text-xl font-bold">
                Order Summary
              </p>
              <div className="cursive-font grid grid-cols-2 text-sm gap-3 py-4">
                <div>Sub Total</div>
                <div className="text-right philosopher-font">
                  {currencySymbol} {totalCartPrice}
                </div>
                <div>Shipping Fee</div>
                <div className="text-right philosopher-font">
                  {currencySymbol} {cartDeliveryPrice}
                </div>

                {discount && (
                  <>
                    <div>Discount Applied</div>
                    <div className="text-right philosopher-font">
                      {" "}
                      - {currencySymbol}{" "}
                      {isNaN(discount.discountAmount) ||
                      discount.discountAmount == "null"
                        ? "0"
                        : discount.discountAmount}
                    </div>
                  </>
                )}
              </div>
              <div className="cursive-font font-semibold grid grid-cols-2 text-md gap-3 border-t border-black py-4 text-[#832729]">
                <div>
                  Total
                  <span className="text-[12px]"> ( Inc. of all Taxes ) </span>
                </div>
                <div className="text-right philosopher-font">
                  {currencySymbol} {afterDiscountCartPrice}
                </div>
              </div>
            </div>
            {/* Confirm Order */}
            <div className="mt-4">
              {/* <div className="bg-gray-500 py-2 px-4 text-white">
                CONFIRM ORDER
              </div> */}
              <div className="flex flex-col justify-center gap-3 px-0 py-1">
                {cartItems.length > 0 ? (
                  <div className="flex flex-col gap-4">
                    {cartItems.map((product) => (
                      <div
                        key={product.productId}
                        className="flex p-4 bg-transparent border border-[#832729] shadow-md rounded-lg"
                      >
                        <div className="w-24 h-24 overflow-hidden">
                          <img
                            className="w-full h-full object-cover"
                            src={
                              product.image
                                ? product.image
                                : "default-image.jpg"
                            }
                            alt={product.title}
                          />
                        </div>
                        <div className="ml-4 flex-1">
                          <h3 className="heading-font text-lg font-semibold text-[#832729]">
                            {product.title}
                          </h3>
                          <p className="philosopher-font text-gray-600 text-xs mb-1">
                            {currencySymbol} {product.price}
                          </p>
                          <p className="cursive-font text-gray-600 text-xs">
                            Qty: {product.quantity}
                          </p>
                          <div className="mt-3 flex items-center gap-2">
                            <img
                              src="/assets/Checkout/delivery-1.webp"
                              alt="Delivery"
                              width={24}
                              height={24}
                            />
                            <p className="cursive-font text-[12px]">
                              Delivery within{" "}
                              <span className="font-semibold">
                                3 - 7 business days.
                              </span>
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                    {/* Payment Button */}
                    <div className="mb-3 flex justify-center">
                      <div className="mt-3 px-3">
                        <button
                          onClick={handlePayment}
                          className="heading-font bg-[#924546] text-white font-semibold px-14 py-4 rounded-md shadow-md hover:bg-[#b87253] hover:text-white transition text-sm md:text-lg"
                        >
                          Proceed To Pay {currencySymbol}{" "}
                          {afterDiscountCartPrice}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p className="cursive-font text-lg font-medium">
                    No items in your cart.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Component */}
      <SelectAddressModal isOpen={showModal} onClose={closeModal} />

      {/* View Address Modal */}
      <Modal
        open={openViewAddress}
        onClose={handleCloseViewAddress}
        disableScrollLock
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="flex items-center justify-center min-h-screen">
          <div
            className="bg-white text-[#232222] rounded-lg shadow-lg w-full sm:w-full max-w-4xl p-4 sm:p-8 overflow-hidden"
            role="dialog"
            aria-modal="true"
          >
            {/* Modal Header */}
            <div className="border-b border-[#B87253] flex justify-between items-center pb-4">
              <h2
                className="heading-font font-bold text-2xl text-[#B87253]"
                id="modal-modal-title"
              >
                {selectedAddress?.title} Address
              </h2>
              <button
                className="p-2 text-[#232222] hover:text-[#B87253] transition duration-200"
                onClick={handleCloseViewAddress}
                aria-label="Close modal"
              >
                <RxCross2 size={24} />
              </button>
            </div>

            {/* Address Details */}
            <div className="space-y-4 pt-6 p-6">
              <p>
                <span className="font-semibold text-[#B87253]">Name:</span>{" "}
                {selectedAddress?.name}
              </p>
              <p>
                <span className="font-semibold text-[#B87253]">Mobile No:</span>{" "}
                {selectedAddress?.mobileNo}
              </p>
              <p>
                <span className="font-semibold text-[#B87253]">Address:</span>{" "}
                {selectedAddress?.address}
              </p>
              <p>
                <span className="font-semibold text-[#B87253]">City:</span>{" "}
                {selectedAddress?.city}
              </p>
              <p>
                <span className="font-semibold text-[#B87253]">State:</span>{" "}
                {selectedAddress?.state}
              </p>
              <p>
                <span className="font-semibold text-[#B87253]">Pincode:</span>{" "}
                {selectedAddress?.pincode}
              </p>
              <p>
                <span className="font-semibold text-[#B87253]">Landmark:</span>{" "}
                {selectedAddress?.landmark}
              </p>
              <p>
                <span className="font-semibold text-[#B87253]">Country:</span>{" "}
                {selectedAddress?.country}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="heading-font mt-8 flex justify-end gap-4">
              <button
                onClick={handleCloseViewAddress}
                className="px-6 py-3 bg-transparent border border-[#C5AB6F] hover:bg-[#C5AB6F] text-[#232222] font-medium rounded-lg transition duration-200"
                aria-label="Close"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </Modal>

      {/* Add Address Modal */}
      <Modal
        open={openAddAddress}
        onClose={handleCloseAddAddress}
        disableScrollLock
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="flex items-center justify-center min-h-screen">
          <div className="bg-white text-[#232222] rounded-lg shadow-lg w-full max-w-4xl p-4 sm:p-8 overflow-hidden">
            {/* Scrollable Content */}
            <div className="max-h-[60vh] sm:max-h-[80vh] overflow-y-auto scrollbar-thin scrollbar-thumb-[#B87253] scrollbar-track-[#EAE3D4]">
              {/* Modal Header */}
              <div className="border-b border-[#B87253] flex justify-between items-center pb-4">
                <h2 className="heading-font font-bold text-2xl text-[#B87253] heading-font">
                  Add Address
                </h2>
                <button
                  className="p-2 text-[#232222] hover:text-[#B87253] transition duration-200"
                  onClick={handleCloseAddAddress}
                >
                  <RxCross2 size={24} />
                </button>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Dynamic Input Fields */}
                {["name", "address", "landmark"].map((key) => (
                  <div key={key} className="flex flex-col">
                    <label
                      htmlFor={key}
                      className="heading-font text-[#232222] font-medium mb-1 text-sm"
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1)} <span className="text-red-500 text-[23px]">{"*"}</span>
                    </label>
                    <input
                      id={key}
                      name={key}
                      value={formData[key]}
                      onChange={handleFormChange}
                      className="cursive-font w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                      placeholder={`Enter ${key}`}
                    />
                  </div>
                ))}

                {/* Country */}
                <div>
                  <label className="text-sm font-medium mb-1">Country <span className="text-red-500 text-[20px]">{"*"}</span></label>
                  <select
                    value={formData.country}
                    onChange={handleCountryChange}
                    className="w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                  >
                    <option value="">Select Country</option>
                    {countries.map((country) => (
                      <option key={country.isoCode} value={country.isoCode}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                  {errors.country && (
                    <p className="text-red-500 text-sm">{errors.country}</p>
                  )}
                </div>

                {/* State */}
                <div>
                  <label className="text-sm font-medium mb-1">State <span className="text-red-500 text-[20px]">{"*"}</span></label>
                  <input
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                    placeholder="Enter state"
                    className="cursive-font w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                  />
                  {errors.state && (
                    <p className="text-red-500 text-sm">{errors.state}</p>
                  )}
                </div>

                {/* City */}
                <div>
                  <label className="text-sm font-medium mb-1">City <span className="text-red-500 text-[20px]">{"*"}</span></label>
                  <input
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    placeholder="Enter city"
                    className="cursive-font w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                  />
                  {errors.city && (
                    <p className="text-red-500 text-sm">{errors.city}</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="text-sm font-medium mb-1">
                    Mobile Number <span className="text-red-500 text-[20px]">{"*"}</span>
                  </label>
                  <div className="flex items-center">
                    <input
                      value={formData.mobileNo}
                      onChange={(e) => {
                        setFormData({
                          ...formData,
                          mobileNo: e.target.value, // User inputs only the mobile number part
                        });
                      }}
                      placeholder="Enter mobile number"
                      className="cursive-font w-full p-3 rounded-r-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                    />
                  </div>
                  {errors.mobileNo && (
                    <p className="text-red-500 text-sm">{errors.mobileNo}</p>
                  )}
                </div>

                {/* Pincode */}
                <div>
                  <label className="text-sm font-medium mb-1">Pincode <span className="text-red-500 text-[20px]">{"*"}</span></label>
                  <input
                    value={formData.pincode}
                    onChange={(e) =>
                      setFormData({ ...formData, pincode: e.target.value })
                    }
                    placeholder="Enter pincode"
                    className="cursive-font w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                  />
                  {errors.pincode && (
                    <p className="text-red-500 text-sm">{errors.pincode}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="heading-font mt-8 flex justify-end gap-4">
              <button
                onClick={handleCloseAddAddress}
                className="px-6 py-3 bg-transparent border border-[#C5AB6F] hover:bg-[#C5AB6F] text-[#232222] font-medium rounded-lg transition duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAddAddress} // Trigger the function here
                className="px-6 py-3 bg-[#EAE3D4] hover:bg-[#C5AB6F] text-[#232222] font-medium rounded-lg transition duration-200"
              >
                Add Address
              </button>
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        open={openEditAddress}
        onClose={handleCloseEditAddress}
        disableScrollLock
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="flex items-center justify-center min-h-screen">
          <div className="bg-white text-[#232222] rounded-lg shadow-lg w-full max-w-4xl p-4 sm:p-8 overflow-hidden">
            {/* Scrollable Content */}
            <div className="max-h-[60vh] sm:max-h-[80vh] overflow-y-auto scrollbar-thin scrollbar-thumb-[#B87253] scrollbar-track-[#EAE3D4]">
              {/* Modal Header */}
              <div className="border-b border-[#B87253] flex justify-between items-center pb-4">
                <h2 className="font-bold text-2xl text-[#B87253] heading-font">
                  Edit Address
                </h2>
                <button
                  className="p-2 text-[#232222] hover:text-[#B87253] transition duration-200"
                  onClick={handleCloseEditAddress}
                >
                  <RxCross2 size={24} />
                </button>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                {/* Dynamic Input Fields */}
                {["name", "address", "landmark"].map((key) => (
                  <div key={key} className="flex flex-col">
                    <label
                      htmlFor={key}
                      className="text-[#232222] font-medium mb-1 text-sm"
                    >
                      {key.charAt(0).toUpperCase() + key.slice(1)}
                    </label>
                    <input
                      id={key}
                      name={key}
                      value={formData[key]}
                      onChange={handleFormChange}
                      className="w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-[#B87253] focus:outline-none text-[#232222] text-sm"
                      placeholder={`Enter ${key}`}
                    />
                  </div>
                ))}

                {/* Country */}
                <div>
                  <label className="text-sm font-medium mb-1">Country</label>
                  <select
                    value={formData.country}
                    onChange={handleCountryChange}
                    className="w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                  >
                    <option value="">Select Country</option>
                    {countries.map((country) => (
                      <option key={country.isoCode} value={country.isoCode}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                  {errors.country && (
                    <p className="text-red-500 text-sm">{errors.country}</p>
                  )}
                </div>

                {/* State */}
                <div>
                  <label className="text-sm font-medium mb-1">State</label>
                  <input
                    value={formData.state}
                    onChange={(e) =>
                      setFormData({ ...formData, state: e.target.value })
                    }
                    placeholder="Enter state"
                    className="cursive-font w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                  />
                  {errors.state && (
                    <p className="text-red-500 text-sm">{errors.state}</p>
                  )}
                </div>

                {/* City */}
                <div>
                  <label className="text-sm font-medium mb-1">City</label>
                  <input
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    placeholder="Enter city"
                    className="cursive-font w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                  />
                  {errors.city && (
                    <p className="text-red-500 text-sm">{errors.city}</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label className="text-sm font-medium mb-1">
                    Mobile Number
                  </label>
                  <div className="flex items-center">
                    <input
                      value={formData.mobileNo}
                      onChange={(e) =>
                        setFormData({ ...formData, mobileNo: e.target.value })
                      }
                      placeholder="Enter mobile number"
                      className="w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                    />
                  </div>
                  {errors.mobileNo && (
                    <p className="text-red-500 text-sm">{errors.mobileNo}</p>
                  )}
                </div>

                {/* Pincode */}
                <div>
                  <label className="text-sm font-medium mb-1">Pincode</label>
                  <input
                    value={formData.pincode}
                    onChange={(e) =>
                      setFormData({ ...formData, pincode: e.target.value })
                    }
                    placeholder="Enter pincode"
                    className="w-full p-3 rounded-lg bg-transparent border border-[#B87253] focus:border-[#B87253] focus:ring-0 focus:outline-none text-[#232222] text-sm"
                  />
                  {errors.pincode && (
                    <p className="text-red-500 text-sm">{errors.pincode}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex justify-end gap-4">
              <button
                onClick={handleCloseEditAddress}
                className="px-6 py-3 border border-[#C5AB6F] hover:bg-[#C5AB6F] text-[#232222] font-medium rounded-lg transition duration-200"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateAddress}
                className="px-6 py-3 bg-[#EAE3D4] hover:bg-[#C5AB6F] text-[#232222] font-medium rounded-lg transition duration-200"
              >
                Update Address
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};
