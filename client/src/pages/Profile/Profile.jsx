import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { getUser } from "../../actions/userActions";
import { Loader } from "../../components/Global/Loader";

const getInitials = (firstName, lastName) => {
  const str = firstName.charAt(0) + lastName.charAt(0);
  return str.toUpperCase();
};

const firstUpper = (name) => {
  return name.charAt(0).toUpperCase() + name.slice(1);
};

export const Profile = () => {
  const dispatch = useDispatch();
  const { isLogin, user, loading, authLoading } = useSelector((state) => state.user);
  const [authChecked, setAuthChecked] = useState(false);


  useEffect(() => {
    dispatch(getUser());
  }, [dispatch]);

  useEffect(() => {
      if (!authLoading) {
        setAuthChecked(true);
      }
    }, [authLoading]);
  
    if (!authChecked || authLoading) {
      return (
        <div className="h-screen flex justify-center items-center">
          <Loader />
        </div>
      );
    }

  return (
    <div className="min-h-screen bg-[#f9f7f5] flex justify-center items-center py-10 px-5 pt-36 md:pt-48">
      {loading ? (
        <div className="flex items-center justify-center mt-36">
          <Loader />
        </div>
      ) : isLogin ? (
        <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-3xl">
          {/* Profile Header */}
          <div className="flex flex-col items-center text-center gap-4">
            <div className="cursive-font w-24 h-24 flex items-center justify-center text-3xl font-bold bg-[#EAE3D4] text-[#232222] rounded-full shadow-md">
              {getInitials(user.firstName, user.lastName)}
            </div>
            <h1 className="heading-font text-2xl font-semibold text-[#232222]">
              {firstUpper(user.firstName)} {firstUpper(user.lastName)}
            </h1>
            <p className="heading-font text-lg text-[#b87253]">{user.email.toLowerCase()}</p>
          </div>

          {/* Profile Details */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <p className="cursive-font text-sm text-[#b87253] font-medium">Name</p>
              <p className="cursive-font bg-[#f9f7f5] border border-[#EAE3D4] rounded-md px-4 py-2 mt-1 text-[#232222]">
                {firstUpper(user.firstName)} {firstUpper(user.lastName)}
              </p>
            </div>
            <div>
              <p className="cursive-font text-sm text-[#b87253] font-medium">Email ID</p>
              <p className="cursive-font bg-[#f9f7f5] border border-[#EAE3D4] rounded-md px-4 py-2 mt-1 text-[#232222]">
                {user.email.toLowerCase()}
              </p>
            </div>
            <div>
              <p className="cursive-font text-sm text-[#b87253] font-medium">Username</p>
              <p className="cursive-font bg-[#f9f7f5] border border-[#EAE3D4] rounded-md px-4 py-2 mt-1 text-[#232222]">
                {user.username ?? "Not Added"}
              </p>
            </div>
            <div>
              <p className="cursive-font text-sm text-[#b87253] font-medium">Date of Birth</p>
              <p className="cursive-font bg-[#f9f7f5] border border-[#EAE3D4] rounded-md px-4 py-2 mt-1 text-[#232222]">
                {user.dob
                  ? new Date(user.dob).toLocaleDateString("en-GB")
                  : "Not Added"}
              </p>
            </div>
            <div>
              <p className="cursive-font text-sm text-[#b87253] font-medium">Country</p>
              <p className="cursive-font bg-[#f9f7f5] border border-[#EAE3D4] rounded-md px-4 py-2 mt-1 text-[#232222]">
                {user.country ?? "Not Added"}
              </p>
            </div>
            <div>
              <p className="cursive-font text-sm text-[#b87253] font-medium">Mobile Number</p>
              <p className="cursive-font bg-[#f9f7f5] border border-[#EAE3D4] rounded-md px-4 py-2 mt-1 text-[#232222]">
                {user.phoneNo ?? "Not Added"}
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/orders"
              className="heading-font bg-[#EAE3D4] text-[#232222] font-semibold px-8 py-2 rounded-md shadow hover:bg-[#b87253] hover:text-white transition"
            >
              Your Orders
            </Link>
            <Link
              to="/wishlist"
              className="heading-font bg-[#EAE3D4] text-[#232222] font-semibold px-8 py-2 rounded-md shadow hover:bg-[#b87253] hover:text-white transition"
            >
              Your Wishlist
            </Link>
            <Link
              to="/cart"
              className="heading-font bg-[#EAE3D4] text-[#232222] font-semibold px-8 py-2 rounded-md shadow hover:bg-[#b87253] hover:text-white transition"
            >
              Your Cart
            </Link>
            <Link
              to="/profile/edit"
              className="heading-font bg-[#EAE3D4] text-[#232222] font-semibold px-8 py-2 rounded-md shadow hover:bg-[#b87253] hover:text-white transition"
            >
              Edit Profile
            </Link>
          </div>
        </div>
      ) : (
        <UnAuthorized />
      )}
    </div>
  );
};
