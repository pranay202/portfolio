import { useState, useEffect } from "react";
import { Modal, Box } from "@mui/material";
import { FaEye, FaEyeSlash, FaGoogle } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";
import { Link, useNavigate } from "react-router-dom";
import "react-datepicker/dist/react-datepicker.css";
import Marquee from "react-fast-marquee";
import { CgSpinnerTwoAlt } from "react-icons/cg";
import { useDispatch, useSelector } from "react-redux";
import {
  login,
  register,
  googleAuth,
  facebookAuth,
  verifyOtp,
  resendOtp,
} from "../../actions/userActions";
import { setShowLoginModalFalse } from "../../slices/userSlice";
import { Country } from "country-state-city";
import parsePhoneNumberFromString from "libphonenumber-js";

const textMarquee = [
  { label: "FREE SHIPPING EVERY MONDAY" },
  { label: "BIRTHDAY TREAT" },
  { label: "PRIORITY SALE ACCESS" },
  { label: "EXCLUSIVE PRODUCTS" },
];

const LoginForm = ({
  setToggleAuth,
  dispatch,
  authLoading,
  userLoginData,
  setUserLoginData,
  setSuccessToggle,
  setErrorMessage,
  errorMessage,
  handleContinueWithGoogle,
  navigate,
  isLogin,
  user,
  handleLogin,
}) => {
  // const handleLogin = (e) => {
  //     e.preventDefault();
  //     dispatch(login(userLoginData, (success) => {
  //         if (success) {
  //             navigate('/admin/dashboard');
  //             setSuccessToggle(true);
  //         } else {
  //             setSuccessToggle(false);
  //         }
  //     }));
  // };

  const handleChangeToRegister = (e) => {
    e.preventDefault();
    setUserLoginData({
      emailOrUsername: "",
      password: "",
    });
    setToggleAuth("register");
  };
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="bg-white">
      <form
        onSubmit={handleLogin}
        className="flex flex-col gap-2 md:px-8 md:py-7 px-5 py-5 md:w-[30em] lg:w-[47vw] xl:w-[42vw] 2xl:w-[35vw] sm:w-[30em] w-[100vw]"
      >
        <button
          onClick={handleContinueWithGoogle}
          type="button"
          className="flex hover:bg-gray-100 items-center justify-center  w-full mt-0 text-sm   border border-black px-3 py-2"
        >
          <FaGoogle className="cursive-font mr-2" /> CONTINUE WITH GOOGLE
        </button>
        {/* <button onClick={handleContinueWithFacebook} type='button' className='flex items-center justify-center hover:bg-blue-700 bg-blue-600 w-full mt-2 text-sm border border-blue-600 text-white  px-3 py-2'>
                    <FaFacebook className='mr-2' /> CONTINUE WITH FACEBOOK
                </button> */}
        <div className="flex items-center ">
          <div className="flex-grow border-t border-gray-400"></div>
          <span className="cursive-font mx-4 text-gray-400">OR</span>
          <div className="flex-grow border-t border-gray-400"></div>
        </div>
        <div className="mt-2">
          <input
            type="text"
            required
            name="loginEmail"
            value={userLoginData.emailOrUsername || ""}
            onChange={(e) => {
              setUserLoginData({
                ...userLoginData,
                emailOrUsername: e.target.value,
              });
            }}
            placeholder="Email or Username"
            className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black"
          />
        </div>
        <div className="mt-3">
          <div className="relative w-full">
            <input
              type={showPassword ? "text" : "password"}
              required
              name="loginPassword"
              value={userLoginData.password || ""}
              onChange={(e) => {
                setUserLoginData({
                  ...userLoginData,
                  password: e.target.value,
                });
              }}
              placeholder="Password"
              className="border py-2 w-full border-gray-400 px-2 pr-10 focus:outline-none focus:border-black"
            />
            <div
              className="absolute top-1/2 right-3 transform -translate-y-1/2 text-gray-600 cursor-pointer"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </div>
          </div>

          {errorMessage && (
            <p className="cursive-font text-red-500 text-sm mt-1">
              {errorMessage}
            </p>
          )}
          <div className="mt-2">
            <button
              type="button"
              onClick={() => {
                dispatch(setShowLoginModalFalse()); // Dispatch the action
                navigate("/forgot-password"); // Navigate to the Forgot Password page
              }}
              className="cursive-font underline"
            >
              Forgot Password?
            </button>
          </div>
        </div>
        {authLoading ? (
          <button
            disabled
            className="bg-white w-full mt-4 flex items-center justify-center text-sm border border-black text-black cursor-default px-3 py-2"
          >
            <CgSpinnerTwoAlt className="animate-spin my-0.5" size={24} />
          </button>
        ) : (
          <button
            type="submit"
            className="heading-font bg-black w-full mt-4 text-sm border border-black text-white hover:text-black hover:bg-white px-3 py-3"
          >
            SIGN IN
          </button>
        )}
        <div className="cursive-font mt-3 text-center">
          <p>
            Don't have an account?{" "}
            <button onClick={handleChangeToRegister} className="underline">
              Register
            </button>{" "}
            here.
          </p>
        </div>
      </form>
    </div>
  );
};
export const RegisterForm = ({
  setToggleAuth,
  dispatch,
  authLoading,
  userRegisterData,
  setUserRegisterData,
  setSuccessToggle,
  handleContinueWithGoogle,
  handleContinueWithFacebook,
  setInputErrors,
  inputErrors,
}) => {
  const currentYear = new Date().getFullYear();
  const minYear = currentYear - 18; // Minimum year for a person to be 18 years old

  const [otp, setOtp] = useState("");
  const [otpToggle, setOtpToggle] = useState(false);
  const [userId, setUserId] = useState(null);
  const [token, setToken] = useState(null);
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const [errorMessage, setErrorMessage] = useState("");

  //Mobile Number
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [phoneNumberError, setPhoneNumberError] = useState("");

  const allCountries = Country.getAllCountries();

  // Handle country selection
  const handleCountryChange = (e) => {
    const selectedIsoCode = e.target.value;
    const country = allCountries.find((c) => c.isoCode === selectedIsoCode);
    if (!selectedIsoCode) {
      return setSelectedCountry(null);
    }

    if (country) {
      setSelectedCountry(country);
      setUserRegisterData({
        ...userRegisterData,
        country: country.name,
        countryCode: `+${country.phonecode}`,
      });
    }
  };

  // Validate phone number based on selected country
  const validatePhoneNumber = (number) => {
    if (!selectedCountry) return "Please select a country first.";

    const parsedNumber = parsePhoneNumberFromString(
      number,
      selectedCountry.isoCode
    );

    if (!parsedNumber || !parsedNumber.isValid()) {
      return "Invalid phone number.";
    }

    return "";
  };

  const handlePhoneChange = (e) => {
    const number = e.target.value;

    setUserRegisterData((prevState) => ({
      ...prevState,
      mobile: number,
    }));

    setPhoneNumberError(validatePhoneNumber(number));

    //console.log("Updated Mobile Number:", number);
  };

  const validateFirstName = (value) => {
    if (value.length < 3) {
      return "First name must be at least 3 characters long.";
    }
    return "";
  };

  const validateLastName = (value) => {
    if (value.length < 3) {
      return "Last name must be at least 3 characters long.";
    }
    return "";
  };

  const validateEmail = (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) {
      return "Please enter a valid email address.";
    }
    return "";
  };

  const validatePassword = (value) => {
    const passwordRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*])/;
    if (!passwordRegex.test(value)) {
      return "Password must 6 character, at least one uppercase letter and one special character.";
    }
    return "";
  };

  const validateConfirmPassword = (value) => {
    if (value !== userRegisterData.password) {
      return "Passwords do not match.";
    }
    return "";
  };

  const validateDOB = (value) => {
    const selectedDate = new Date(value);
    const today = new Date();
    let age = today.getFullYear() - selectedDate.getFullYear();
    const monthDiff = today.getMonth() - selectedDate.getMonth();
    const dayDiff = today.getDate() - selectedDate.getDate();

    // Adjust the age calculation based on months and days
    if (monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)) {
      age--;
    }

    // Show the error if the user is under 18
    if (age < 18) {
      return "You must be at least 18 years old.";
    }

    return "";
  };

  const handleBlur = (field) => {
    let errorMessage = "";
    switch (field) {
      case "firstName":
        errorMessage = validateFirstName(userRegisterData.firstName);
        break;
      case "lastName":
        errorMessage = validateLastName(userRegisterData.lastName);
        break;
      case "email":
        errorMessage = validateEmail(userRegisterData.email);
        break;
      case "country":
        errorMessage = userRegisterData.country ? "" : "Country is required.";
        break;
      // case "phoneNo":
      //   errorMessage = userRegisterData.mobile
      //     ? ""
      //     : "Phone number is required.";
      //   break;
      case "password":
        errorMessage = validatePassword(userRegisterData.password);
        break;
      case "confirmPassword":
        errorMessage = validateConfirmPassword(
          userRegisterData.confirmPassword
        );
        break;
      case "dob":
        errorMessage = validateDOB(userRegisterData.dob);
        break;
      default:
        break;
    }
    setInputErrors((prev) => ({ ...prev, [field]: errorMessage }));
  };

  const handleResendOtp = () => {
    if (resendDisabled) return;

    setResendDisabled(true);
    setResendTimer(30);

    dispatch(resendOtp(userRegisterData.username, userRegisterData.password));

    const interval = setInterval(() => {
      setResendTimer((prev) => {
        if (prev === 1) {
          clearInterval(interval);
          setResendDisabled(false);
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    // Perform validation on all fields before submitting
    handleBlur("firstName");
    handleBlur("lastName");
    handleBlur("email");
    handleBlur("password");
    handleBlur("confirmPassword");
    handleBlur("dob");
    handleBlur("phoneNo");
    handleBlur("country");

    // if (!userRegisterData.mobile || !userRegisterData.country) {
    //   setInputErrors((prev) => ({
    //     ...prev,
    //     phoneNo: userRegisterData.mobile ? "" : "Phone number is required.",
    //     country: userRegisterData.country ? "" : "Country is required.",
    //   }));
    //   return;
    // }

    //console.log("Final userRegisterData before dispatch:", userRegisterData);

    if (Object.values(inputErrors).every((error) => error === "")) {
      const formData = {
        ...userRegisterData,
        phoneNo: userRegisterData.mobile || "",
      };

      delete formData.countryCode;

      //console.log("Final Data Sent to Backend:", formData);
      setErrorMessage("");
      dispatch(
        register(
          formData,
          setSuccessToggle,
          setOtpToggle,
          setUserId,
          setToken,
          setErrorMessage
        )
      );
    }

    // Check if there are any errors before dispatching the registration
    // if (Object.values(inputErrors).every((error) => error === "")) {
    //   dispatch(
    //     register(userRegisterData, setSuccessToggle, setOtpToggle, setUserId)
    //   );
    // }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    dispatch(verifyOtp(userId, otp, token, setSuccessToggle));
  };
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleChangeToLogin = (e) => {
    e.preventDefault();
    setUserRegisterData({
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      dob: "",
      country: "",
      phoneNo: "",
      password: "",
      confirmPassword: "",
    });
    setToggleAuth("login");
  };

  return (
    <div className="bg-white">
      {!otpToggle ? (
        <form
          onSubmit={handleRegister}
          className="flex flex-col gap-2 md:px-8 md:py-7 px-5 py-5 md:w-[30em] lg:w-[47vw] xl:w-[42vw] 2xl:w-[35vw] sm:w-[30em] w-[100vw]"
        >
          <button
            onClick={handleContinueWithGoogle}
            type="button"
            className="flex hover:bg-gray-100 items-center justify-center w-full mt-0 text-sm border border-black px-3 py-2"
          >
            <FaGoogle className="cursive-font mr-2" /> CONTINUE WITH GOOGLE
          </button>
          <div className="flex items-center ">
            <div className="flex-grow border-t border-gray-400"></div>
            <span className="cursive-font mx-4 text-gray-400">OR</span>
            <div className="flex-grow border-t border-gray-400"></div>
          </div>
          <div className="flex justify-between flex-col sm:flex-row">
            <div className="mt-2">
              <input
                value={userRegisterData.firstName || ""}
                type="text"
                required
                onChange={(e) =>
                  setUserRegisterData({
                    ...userRegisterData,
                    firstName: e.target.value,
                  })
                }
                onBlur={() => handleBlur("firstName")}
                placeholder="First Name"
                className="border py-2 w-full border-gray-400 px-2 sm:px-3 md:px-2 xl:px-5 lg:px-3 focus:outline-none focus:border-black"
              />
              {inputErrors.firstName && (
                <p className="text-red-600 text-sm md:text-xs mt-1 sm:w-32">
                  {inputErrors.firstName}
                </p>
              )}
            </div>
            <div className="mt-4 sm:mt-2">
              <input
                value={userRegisterData.lastName || ""}
                type="text"
                required
                onChange={(e) =>
                  setUserRegisterData({
                    ...userRegisterData,
                    lastName: e.target.value,
                  })
                }
                onBlur={() => handleBlur("lastName")}
                placeholder="Last Name"
                className="border py-2 w-full border-gray-400 px-2 sm:px-3 md:px-2 xl:px-5 lg:px-3 focus:outline-none focus:border-black"
              />
              {inputErrors.lastName && (
                <p className="text-red-600 text-sm md:text-xs mt-1 sm:w-32">
                  {inputErrors.lastName}
                </p>
              )}
            </div>
          </div>
          <div className="flex justify-between flex-col sm:flex-row">
            <div className="mt-2">
              <input
                value={userRegisterData.username || ""}
                type="text"
                required
                onChange={(e) =>
                  setUserRegisterData({
                    ...userRegisterData,
                    username: e.target.value,
                  })
                }
                onBlur={() => handleBlur("username")}
                placeholder="Username"
                className="border py-2 w-full border-gray-400 px-2 sm:px-3 md:px-2 xl:px-5 lg:px-3 focus:outline-none focus:border-black"
              />
              {inputErrors.username && (
                <p className="text-red-600 text-sm md:text-xs mt-1 sm:w-32">
                  {inputErrors.username}
                </p>
              )}
            </div>
            <div className="mt-4 sm:mt-2">
              <input
                value={userRegisterData.email || ""}
                type="email"
                required
                onChange={(e) =>
                  setUserRegisterData({
                    ...userRegisterData,
                    email: e.target.value,
                  })
                }
                onBlur={() => handleBlur("email")}
                placeholder="Email"
                className="border py-2 w-full border-gray-400 px-2 sm:px-3 md:px-2 xl:px-5 lg:px-3 focus:outline-none focus:border-black"
              />
              {inputErrors.email && (
                <p className="text-red-600 text-sm md:text-xs mt-1 sm:w-32">
                  {inputErrors.email}
                </p>
              )}
            </div>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <label
              htmlFor="dob"
              className="cursive-font block w-44 md:w-38 lg:w-34"
            >
              Date of Birth :
            </label>
            <input
              id="dob"
              type="date"
              required
              value={userRegisterData.dob || ""}
              onChange={(e) =>
                setUserRegisterData({
                  ...userRegisterData,
                  dob: e.target.value,
                })
              }
              onBlur={() => handleBlur("dob")}
              className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black"
            />
            {inputErrors.dob && (
              <p className="text-red-600 text-sm md:text-xs mt-1 sm:w-32">
                {inputErrors.dob}
              </p>
            )}
          </div>
          <div className="flex justify-between flex-col sm:flex-row">
            {/* Country Selection */}
            <div className="mt-2 sm:mt-2 w-full sm:w-[48%]">
              <select
                onChange={handleCountryChange}
                className="border border-gray-400 px-3 py-2 w-full focus:outline-none"
              >
                <option value="">Select Country</option>
                {allCountries.map((country) => (
                  <option key={country.isoCode} value={country.isoCode}>
                    {country.name}
                  </option>
                ))}
              </select>
              {inputErrors.country && (
                <p className="text-red-600 text-sm mt-1">
                  {inputErrors.country}
                </p>
              )}
            </div>

            {/* Phone Number Input */}
            <div className="mt-2 sm:mt-2 w-full sm:w-[46%]">
              <div className="flex items-center border border-gray-400">
                <span className="px-3 py-2 bg-gray-200 border-r">
                  {selectedCountry ? `+${selectedCountry.phonecode}` : "+XX"}
                </span>
                <input
                  type="tel"
                  value={userRegisterData.mobile || ""}
                  onChange={handlePhoneChange}
                  placeholder="Mobile Number"
                  className="w-full py-2 px-3 focus:outline-none"
                />
              </div>
              {phoneNumberError && (
                <p className="text-red-600 text-sm mt-1">{phoneNumberError}</p>
              )}
              {inputErrors.phoneNo && (
                <p className="text-red-600 text-sm mt-1">
                  {inputErrors.phoneNo}
                </p> // ✅ Show error
              )}
            </div>
          </div>

          <div className="flex justify-between flex-col sm:flex-row">
            {/* Password Field */}
            <div className="mt-2 w-full sm:mr-2">
              <div className="relative">
                <input
                  value={userRegisterData.password || ""}
                  type={showPassword ? "text" : "password"}
                  required
                  onChange={(e) =>
                    setUserRegisterData({
                      ...userRegisterData,
                      password: e.target.value,
                    })
                  }
                  onBlur={() => handleBlur("password")}
                  placeholder="Password"
                  className="border h-11 w-full border-gray-400 px-3 pr-10 focus:outline-none focus:border-black rounded"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {inputErrors.password && (
                <p className="text-red-600 text-sm mt-1">
                  {inputErrors.password}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="mt-4 sm:mt-2 w-full sm:ml-2">
              <div className="relative">
                <input
                  value={userRegisterData.confirmPassword || ""}
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  onChange={(e) =>
                    setUserRegisterData({
                      ...userRegisterData,
                      confirmPassword: e.target.value,
                    })
                  }
                  onBlur={() => handleBlur("confirmPassword")}
                  placeholder="Confirm Password"
                  className="border h-11 w-full border-gray-400 px-3 pr-10 focus:outline-none focus:border-black rounded"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((prev) => !prev)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600"
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {inputErrors.confirmPassword && (
                <p className="text-red-600 text-sm mt-1">
                  {inputErrors.confirmPassword}
                </p>
              )}
            </div>
          </div>
          {errorMessage && (
            <p className="text-red-500 text-sm mb-2">{errorMessage}</p>
          )}
          <div className="mt-3">
            <button
              type="submit"
              className="cursive-font bg-black text-white py-2 w-full text-sm"
            >
              {authLoading ? "Registering..." : "REGISTER"}
            </button>
            <div className="cursive-font text-center mt-2">
              <p>
                Already have an account?{" "}
                <button
                  onClick={handleChangeToLogin}
                  className="cursive-font underline"
                >
                  Log in
                </button>{" "}
                here.
              </p>
            </div>
          </div>
        </form>
      ) : (
        <div className="flex items-center justify-center p-14 pb-20">
          <form
            onSubmit={handleVerifyOtp}
            className="md:w-1/2 w-full mx-10 md:mt-8 flex flex-col"
          >
            <p className="heading-font text-center text-3xl font-semibold">
              Enter OTP
            </p>
            <div className="mt-5">
              <input
                type="number"
                required
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black  [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>
            <button
              type="submit"
              className="heading-font bg-black w-full mt-4 text-sm border border-black text-white hover:text-black hover:bg-white px-3 py-2"
            >
              VERIFY OTP
            </button>
            <div className="mt-3 flex flex-col items-center">
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={resendDisabled}
                className={`text-sm ${
                  resendDisabled
                    ? "text-gray-400"
                    : "text-blue-500 hover:underline"
                }`}
              >
                {resendDisabled
                  ? `Resend OTP in ${resendTimer}s`
                  : "Resend OTP"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export const AuthModel = ({ showLoginModal, handleCloseAuthModal }) => {
  const [toggleAuth, setToggleAuth] = useState("login");

  const [userLoginData, setUserLoginData] = useState({
    emailOrUsername: "",
    password: "",
  });

  const [successToggle, setSuccessToggle] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [userRegisterData, setUserRegisterData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    dob: "",
    phoneNo: "",
    password: "",
    confirmPassword: "",
  });

  const [inputErrors, setInputErrors] = useState({});

  const { authLoading } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (successToggle) {
      handleOnClose();
    }
  }, [successToggle]);

  const handleContinueWithGoogle = () => {
    dispatch(googleAuth(setSuccessToggle));
  };

  const handleContinueWithFacebook = () => {
    dispatch(facebookAuth(setSuccessToggle));
  };

  const handleOnClose = () => {
    setUserRegisterData({
      firstName: "",
      lastName: "",
      username: "",
      email: "",
      dob: "",
      password: "",
      confirmPassword: "",
    });
    setUserLoginData({
      email: "",
      password: "",
    });
    setToggleAuth("login");
    setSuccessToggle(false);
    setInputErrors({});
    setErrorMessage("");
    handleCloseAuthModal();
  };

  const { isLogin, user } = useSelector((state) => state.user);

  const handleLogin = (e) => {
    e.preventDefault();

    dispatch(
      login(userLoginData, setSuccessToggle, (success, error) => {
        if (success) {
          console.log(user.isAdmin);
          if (user.isAdmin) {
            navigate("/profile");
          } else {
            navigate("/profile");
          }
          setSuccessToggle(true);
          setErrorMessage(""); // Clear any previous error
        } else {
          console.log("Login failed");
          setSuccessToggle(false);
          setErrorMessage(error || "Invalid email or password"); // Set error message
        }
      })
    );
  };

  return (
    <Modal
      open={showLoginModal}
      onClose={handleOnClose}
      aria-labelledby="login-modal"
      aria-describedby="login-form"
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
          width: "100vw",
          overflow: "hidden",
        }}
      >
        <div className="bg-gray-950 overflow-y-auto max-h-full">
          <div className="flex items-center sticky w-full top-0 z-10 flex-col bg-gray-950 md:pt-2 pt-5 md:pb-5 pb-4">
            <button
              onClick={handleOnClose}
              className="text-white absolute right-3 top-3"
            >
              <RxCross2 size={24} />
            </button>
            <img
              src="/assets/images/dkrajLogoVariant2White.webp"
              className="md:w-52 w-36"
              alt="dkrajLogo"
            />

            <p className="heading-font text-gray-200 2xl:text-sm text-xs pt-3 text-center uppercase">
              Join the DKRAJ Club Become a member and get multiple benefits.
            </p>
          </div>
          <div className="cursive-font bg-gray-950 border-t py-2 border-white sm:w-[30em] lg:w-[47vw] xl:w-[42vw] 2xl:w-[35vw] w-[100vw]">
            <Marquee pauseOnHover autoFill speed={30}>
              {textMarquee.map((e) => (
                <span
                  key={e.label}
                  className="cursive-font font-medium cursor-pointer text-white text-xs mx-4"
                >
                  {e.label}
                </span>
              ))}
            </Marquee>
          </div>

          {toggleAuth === "login" ? (
            <LoginForm
              setToggleAuth={setToggleAuth}
              dispatch={dispatch}
              authLoading={authLoading}
              userLoginData={userLoginData}
              setUserLoginData={setUserLoginData}
              handleOnClose={handleOnClose}
              setSuccessToggle={setSuccessToggle}
              setErrorMessage={setErrorMessage}
              errorMessage={errorMessage}
              handleContinueWithGoogle={handleContinueWithGoogle}
              handleContinueWithFacebook={handleContinueWithFacebook}
              navigate={navigate}
              isLogin={isLogin}
              user={user}
              handleLogin={handleLogin}
            />
          ) : (
            <RegisterForm
              setToggleAuth={setToggleAuth}
              dispatch={dispatch}
              authLoading={authLoading}
              userRegisterData={userRegisterData}
              setUserRegisterData={setUserRegisterData}
              setInputErrors={setInputErrors}
              inputErrors={inputErrors}
              handleOnClose={handleOnClose}
              setSuccessToggle={setSuccessToggle}
              handleContinueWithGoogle={handleContinueWithGoogle}
              handleContinueWithFacebook={handleContinueWithFacebook}
            />
          )}
        </div>
      </Box>
    </Modal>
  );
};
