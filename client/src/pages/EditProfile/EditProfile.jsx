import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { MdEdit } from "react-icons/md";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { editProfile } from "../../actions/userActions";
import { CgSpinnerTwoAlt } from "react-icons/cg";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

export const EditProfile = () => {
  const { isLogin, user, loading } = useSelector((state) => state.user);
  const [userData, setUserData] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    dob: "",
    country: "",
    phoneNo: "",
  });

  const [dob, setDob] = useState(user.dob);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      setUserData({
        firstName: user.firstName ?? "",
        lastName: user.lastName ?? "",
        username: user.username ?? "",
        email: user.email ?? "",
        dob: user.dob ?? "",
        country: user.country ?? "",
        phoneNo: user.phoneNo ?? "",
      });
    }
  }, [user]);

  const firstUpper = (name) => {
    return name.charAt(0).toUpperCase() + name.slice(1);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({ ...userData, [name]: value });
  };

  // const handleSubmit = async (e) => {
  //     e.preventDefault();

  //     try {
  //         const dobDate = new Date(dob);
  //         if (isNaN(dobDate)) {
  //             throw new Error('Invalid date format');
  //         }

  //         const updatedData = { ...userData, dob: dobDate.toISOString().split('T')[0] };
  //         dispatch(editProfile(updatedData));
  //     } catch (error) {
  //         console.error('Error formatting dob:', error);
  //     }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const requiredFields = [
      "username",
      "firstName",
      "lastName",
      "email",
      "country",
      "phoneNo",
    ];

    const fieldLabels = {
      username: "Username",
      firstName: "First Name",
      lastName: "Last Name",
      email: "Email ID",
      country: "Country",
      phoneNo: "Mobile Number",
    };

    try {
      // Validate required fields
      for (const field of requiredFields) {
        if (!userData[field] || String(userData[field]).trim() === "") {
          toast.error(`${fieldLabels[field]} cannot be empty or just spaces`);
          return;
        }
      }

      // Validate and format DOB
      const dobDate = new Date(dob);
      if (!dob || isNaN(dobDate)) {
        toast.error("Please select a valid date of birth.");
        return;
      }

      const formattedDOB = dobDate.toISOString().split("T")[0];

      const updatedData = {
        ...userData,
        dob: formattedDOB,
      };

      dispatch(editProfile(updatedData));
      toast.success("Profile updated successfully.");
    } catch (error) {
      console.error("Error during form submission:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  const handleClose = () => {
    navigate("/profile");
  };

  return (
    <div className="min-h-screen bg-[#f9f7f5] pt-36 md:pt-48">
      {isLogin ? (
        <div className="md:pt-10 md:px-36 px-1 pb-20">
          <div className="bg-white shadow-lg rounded-xl p-8 mx-auto mb-8 max-w-3xl">
            {/* Title */}
            <div className="text-center mb-8">
              <h1 className="heading-font text-3xl font-bold text-[#232222]">
                Edit Profile
              </h1>
            </div>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="grid md:grid-cols-2 grid-cols-1 md:gap-8 gap-4"
            >
              {/* User Details */}
              {[
                {
                  label: "Username",
                  key: "username",
                  value: userData.username,
                },
                {
                  label: "First Name",
                  key: "firstName",
                  value: firstUpper(userData.firstName),
                },
                {
                  label: "Last Name",
                  key: "lastName",
                  value: firstUpper(userData.lastName),
                },
                {
                  label: "Email ID",
                  key: "email",
                  value: userData.email,
                },
                {
                  label: "Country",
                  key: "country",
                  value: userData.country,
                },
                {
                  label: "Mobile Number",
                  key: "phoneNo",
                  value: userData.phoneNo,
                },
              ].map((field) => (
                <div key={field.key} className="mx-10">
                  <p className="font-medium text-[#b87253]">{field.label}</p>
                  <div className="cursive-font bg-[#f9f7f5] border border-[#EAE3D4] flex items-center justify-between px-3 py-2 mt-2 text-sm rounded-md">
                    {field.key === "username" ? (
                      <input
                        type="text"
                        name={field.key}
                        className="cursive-font bg-[#f9f7f5] outline-none w-11/12"
                        value={field.value}
                        placeholder={field.value || "Please add username"}
                        onChange={handleInputChange}
                        required
                      />
                    ) : (
                      <input
                        type="text"
                        name={field.key}
                        className={`cursive-font bg-[#f9f7f5] outline-none w-11/12 ${
                          field.key === "email" ? "filter blur-sm" : ""
                        }`}
                        value={field.value}
                        onChange={handleInputChange}
                        readOnly={field.key === "email"}
                        required
                      />
                    )}

                    <MdEdit size={20} />
                  </div>
                </div>
              ))}

              {/* Date of Birth */}
              <div className="mx-10">
                <p className="font-medium text-[#b87253]">Date of Birth</p>
                <div className="cursive-font bg-[#f9f7f5] border border-[#EAE3D4] rounded-md flex items-center justify-between px-3 py-2 mt-2 text-sm">
                  <DatePicker
                    selected={dob}
                    onChange={(date) => setDob(date)}
                    className="cursive-font bg-[#f9f7f5] outline-none w-12/12"
                    dateFormat="dd/MM/yyyy"
                    placeholderText={!dob ? "Please add date of birth" : ""}
                    required
                    showMonthDropdown
                    showYearDropdown
                    dropdownMode="select"
                  />
                  <MdEdit size={20} />
                </div>
              </div>

              {/* Buttons */}
              <div className="mt-6 flex justify-end gap-4 mx-10">
                <button
                  type="button"
                  onClick={handleClose}
                  className="heading-font bg-[#EAE3D4] text-[#232222] px-4 py-2 rounded-md hover:bg-[#b87253] hover:text-white transition"
                >
                  Close
                </button>
                {loading ? (
                  <button
                    disabled
                    className="heading-font bg-[#EAE3D4] text-white px-4 py-2 rounded-md hover:bg-[#b87253] hover:text-white transition"
                  >
                    <CgSpinnerTwoAlt
                      className="animate-spin my-0.5"
                      size={24}
                    />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="heading-font bg-[#EAE3D4] text-[#232222] px-4 py-2 rounded-md hover:bg-[#b87253] hover:text-white transition"
                  >
                    Confirm Edit
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      ) : (
        <UnAuthorized />
      )}
    </div>
  );
};
