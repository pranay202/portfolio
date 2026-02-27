import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiShoppingBag, HiMiniBars3, HiUser } from "react-icons/hi2";
import { FaChevronDown } from "react-icons/fa";
import { MdFavorite } from "react-icons/md";
import { Drawer, IconButton, Menu, MenuItem, Badge } from "@mui/material";
import { PromotionLabel } from "./PromotionLabel";
import { AuthModel } from "./AuthModels";
import { useSelector, useDispatch } from "react-redux";
import { verify } from "../../actions/userActions";
import { LogoutDialog } from "./LogoutDialog";
import CloseIcon from "@mui/icons-material/Close";
import toast from "react-hot-toast";
import {
  setShowLoginModalTrue,
  setShowLoginModalFalse,
} from "../../slices/userSlice";
import { HiShoppingCart, HiHeart } from "react-icons/hi";

import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import ListAltIcon from "@mui/icons-material/ListAlt";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import LogoutIcon from "@mui/icons-material/Logout";
import SearchBar from "../../pages/SearchBar/SearchBar";
import NavigationList from "../../pages/Home/NavigationLink";
import { CurrencyContext } from "../../context/CurrencyContext";
import { ClientIPContext } from "../../context/ClientIPContext";
import { useEffect } from "react";
import { API_URL } from "../../config/api.config";
import RegionDropdown from "../../Utils/countryDropdown";
// import RegionDropdown from "../../Utils/countryDropdown";

// const API_URL = import.meta.env.VITE_API_KEY;

export const Navbar = () => {
  // State variables

  const token = localStorage.getItem("token");
  const [drawerOpen, setDrawerOpen] = useState(false); // Drawer open state
  const [anchorEl, setAnchorEl] = useState(null); // Menu anchor element for user menu
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false); // Logout confirmation dialog state

  const [discountText, setDiscountText] = useState(null);

  // Navigation hook from React Router
  const navigate = useNavigate();

  //Price Change Based On User IP Address
  const clientIP = useContext(ClientIPContext);

  //Currency Symbol Change Based On User IP Address
  const { currencySymbol, country } = useContext(CurrencyContext);

  // Redux state access
  const { isLogin, user, showLoginModal } = useSelector((state) => state.user);
  // Count the number of items in the cart for the badge in the cart.
  const itemCount = useSelector((state) => state.cart.itemCount);

  const dispatch = useDispatch();

  const [accordionOpen, setAccordionOpen] = useState(false);

  // Toggle drawer function
  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setAccordionOpen(false);
    setDrawerOpen(open);
  };

  // Handle opening user menu
  const handleMenuOpen = (event) => {
    if (!isLogin) {
      // Show login modal if user is not logged in
      dispatch(setShowLoginModalTrue());
      return;
    }
    // Open user menu
    setAnchorEl(event.currentTarget);
  };

  // Handle closing user menu
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  // Handle closing authentication modal
  const handleCloseAuthModal = () => {
    dispatch(setShowLoginModalFalse());
  };

  // Handle opening logout confirmation dialog
  const handleLogoutDialogOpen = () => {
    setLogoutDialogOpen(true);
    handleMenuClose();
  };

  // Handle closing logout confirmation dialog
  const handleLogoutDialogClose = () => {
    setLogoutDialogOpen(false);
  };

  // Handle logout action
  const handleLogout = () => {
    localStorage.removeItem("token");
    dispatch(verify());
    handleLogoutDialogClose();
    navigate("/");
    toast.success("Logout Successful!");
  };

  //Discount Price Based On User IP Address
  const getCountryBasedDetails = (country) => {
    switch (country) {
      case "IN":
        return {
          percentage1: "10",
          discountThreshold1: "10,000",
          percentage2: "15",
          discountThreshold2: "15,000",
        };
      case "QA":
        return {
          percentage1: "15",
          discountThreshold1: "500",
          percentage2: "20",
          discountThreshold2: "1000",
        };
      default:
        return {
          percentage1: "15",
          discountThreshold1: "120",
          percentage2: "20",
          discountThreshold2: "180",
        };
    }
  };

  const { percentage1, discountThreshold1, percentage2, discountThreshold2 } =
    getCountryBasedDetails(country);

  useEffect(() => {
    const fetchDiscount = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/v7/discount/latest-discount`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
              "x-forwarded-for": clientIP,
            },
          }
        );

        if (!response.ok) {
          setDiscountText(null);
          return;
        }

        const data = await response.json();

        if (data.success) {
          // Example: Format into "Use coupon code 123 and get 12% OFF"
          const discountMessage = `Use coupon code ${data.data.code} and get ${data.data.discountPercentage}% OFF`;
          setDiscountText(discountMessage);
        } else {
          setDiscountText(null);
        }
      } catch (error) {
        setDiscountText(null);
      }
    };

    fetchDiscount();
  }, [API_URL, token, clientIP]);

  return (
    <>
      {/* Navbar section */}
      <nav className="navbar-color uppercase text-color heading-font fixed z-50 w-full bg-white border-b border-gray-300">
        <PromotionLabel
          text={
            discountText
              ? discountText
              : `Enjoy ${percentage1}% off on purchases above ${currencySymbol}${discountThreshold1} and ${percentage2}% off on purchases above ${currencySymbol}${discountThreshold2}`
          }
        />

        {/* Navbar content */}
        <div className="flex justify-between items-center pl-3 md:gap-0 md:px-16 md:pt-0 pt-3 md:pb-1 pb-1">
          {/* Mobile menu icon */}
          <div className="xl:hidden flex">
            <IconButton onClick={toggleDrawer(true)}>
              <HiMiniBars3 size={29} />
            </IconButton>
          </div>

          {/* Logo and navigation links */}
          <div className="flex justify-center items-center md:mr-0 md:ml-0 ml-0">
            <Link
              to="/"
              className="font-bold md:text-4xl text-xl text-center h-10 md:h-20 flex justify-center items-center pb-1"
            >
              <img
                style={{ marginTop: "1rem" }}
                src="/assets/images/logodkrajnew.webp"
                alt="DKRAJ JEWELS"
                className="object-cover h-[2.1em]"
              />
            </Link>

            {/* <div className="heading-font xl:flex items-center gap-8 ml-18 pt-3 justify-center hidden"> */}
            {/* SHOP route with dropdown on hover */}
            {/* <div className="dropdown">
                <Link
                  to="/shop"
                  className="text-xs lg:pb-1 2xl:pb-0 2xl:text-lg animated-underline dropdown-toggle"
                >
                  SHOP
                </Link>
                <div style={{ width: "38rem" }} className="dropdown-menu z-70">
                  <div className="dropdown-column">
                    <p className="dropdown-header">CATEGORY</p>
                    <Link to="/shop/bangles" className="dropdown-item">
                      Bangles
                    </Link>
                    <br />
                    <Link to="/shop/bracelets" className="dropdown-item">
                      Bracelet
                    </Link>
                    <br />
                    <Link to="/shop/head-jewel" className="dropdown-item">
                      Head Jewelry
                    </Link>
                    <br />
                    <Link to="/shop/earrings" className="dropdown-item">
                      Earrings
                    </Link>
                    <br />
                  </div>

                  <div
                    style={{ marginTop: "2.2rem" }}
                    className="dropdown-column"
                  >
                    <Link to="/shop/rings" className="dropdown-item">
                      Rings
                    </Link>
                    <br />
                    <Link to="/shop/mangalsutras" className="dropdown-item">
                      Mangalsutra
                    </Link>
                    <br />
                    <Link to="/shop/necklace" className="dropdown-item">
                      Necklace
                    </Link>
                    <br />
                    <Link to="/shop/nose-pins" className="dropdown-item">
                      Nose pins
                    </Link>
                    <br />
                  </div>
                  <div
                    style={{ marginTop: "2.2rem" }}
                    className="dropdown-column"
                  >
                    <Link to="/shop/bridal-sets" className="dropdown-item">
                      Bridal Sets
                    </Link>
                    <br />
                    <Link to="/shop/wedding" className="dropdown-item">
                      Wedding Sets
                    </Link>
                    <br />
                    <Link to="/shop/pendants" className="dropdown-item">
                      Pendants
                    </Link>
                    <br />
                  </div>
                  <div className="dropdown-column">
                    <p className="dropdown-header">GENDER</p>
                    <Link to="/shop/gender/women" className="dropdown-item">
                      WOMEN
                    </Link>
                    <br />
                    <Link to="/shop/gender/men" className="dropdown-item">
                      MEN
                    </Link>
                    <br />
                    <Link to="/shop/gender/kid" className="dropdown-item">
                      KIDS
                    </Link>
                  </div> */}
            {/* <div className="dropdown-column">
                    <p className="dropdown-header">PRICE BAND</p>
                    <Link to="/shop/under-25k" className="dropdown-item">
                      Under 25K
                    </Link>
                    <br />
                    <Link to="/shop/25000-50000" className="dropdown-item">
                      25K-50K
                    </Link>
                    <br />
                    <Link to="/shop/50k-1L" className="dropdown-item">
                      50K-1L
                    </Link>
                    <br />
                    <Link to="/shop/above-1L" className="dropdown-item">
                      1L & ABOVE
                    </Link>
                  </div> */}
            {/* </div>
              </div> */}

            {/* <Link
                to="/shop/best-sellers"
                className="text-xs 2xl:text-lg animated-underline"
              >
                BEST SELLERS
              </Link>
              <Link
                to="/shop/earrings"
                className="text-xs 2xl:text-lg animated-underline"
              >
                EARRINGS
              </Link>
              <Link
                to="/shop/rings"
                className="text-xs 2xl:text-lg animated-underline"
              >
                RINGS
              </Link>
              <Link
                to="/shop/necklace"
                className="text-xs 2xl:text-lg animated-underline"
              >
                NECKLACES
              </Link>
              <Link
                to="/shop/bracelets"
                className="text-xs 2xl:text-lg animated-underline"
              >
                BRACELETS
              </Link>
            </div> */}
          </div>
          <div className="flex-grow px-4 pr-20 hidden xl:block">
            <SearchBar />
          </div>

          <div className="xl:hidden">
            {isLogin ? (
              // When logged in, show Profile and Logout options
              <>
                <div className="icon-container flex items-center space-x-1 md:space-x-3 pr-2">
                  {/* Profile Icon */}
                  <IconButton
                    className="animated-underline flex flex-col items-center"
                    onClick={handleMenuOpen}
                  >
                    <HiUser size={23} className="text-gray-500" />
                    <span className="text-sm text-gray-500 hidden md:block">
                      {user.firstName}
                    </span>
                  </IconButton>

                  {/* Wishlist Icon */}
                  <IconButton
                    className="animated-underline flex flex-col items-center"
                    onClick={() => navigate("/wishlist")}
                  >
                    <HiHeart size={23} className="text-gray-500" />
                    <span className="text-sm text-gray-500 hidden md:block">
                      Wishlist
                    </span>
                  </IconButton>

                  {/* Cart Icon with Badge */}
                  <IconButton
                    className="animated-underline flex flex-col items-center"
                    onClick={() => navigate("/cart")}
                  >
                    <Badge
                      badgeContent={itemCount} // Replace with your cart count variable
                      color="primary"
                      showZero
                    >
                      <ShoppingCartIcon size={23} className="text-gray-500" />
                    </Badge>
                    <span className="text-sm text-gray-500 hidden md:block">
                      Cart
                    </span>
                  </IconButton>
                </div>

                {/* User menu for logged-in users */}
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  disableScrollLock={true} // Disable scroll lock for better usability
                  className="pt-1"
                >
                  <MenuItem
                    onClick={() => {
                      navigate("/profile");
                      handleMenuClose();
                    }}
                  >
                    <AccountCircleIcon style={{ marginRight: 8 }} />
                    <p className="font-semibold">Profile</p>
                  </MenuItem>

                  <MenuItem
                    onClick={() => {
                      navigate("/orders");
                      handleMenuClose();
                    }}
                  >
                    <ListAltIcon style={{ marginRight: 8 }} />
                    <p className="font-semibold">Orders</p>
                  </MenuItem>

                  <MenuItem
                    onClick={() => {
                      navigate("/cart");
                      handleMenuClose();
                    }}
                  >
                    <ShoppingCartIcon style={{ marginRight: 8 }} />
                    <p className="font-semibold">Cart</p>
                  </MenuItem>

                  {user.isAdmin && (
                    <MenuItem
                      onClick={() => {
                        navigate("/admin/dashboard");
                        handleMenuClose();
                      }}
                    >
                      <AdminPanelSettingsIcon style={{ marginRight: 8 }} />
                      <p className="font-semibold">Admin</p>
                    </MenuItem>
                  )}
                  <MenuItem onClick={handleLogoutDialogOpen}>
                    <LogoutIcon style={{ marginRight: 8, color: "red" }} />
                    <p style={{ color: "red" }} className="font-semibold">
                      Logout
                    </p>
                  </MenuItem>
                </Menu>
              </>
            ) : (
              // When not logged in, show "My Account" with login and signup options
              <div className="icons-wrapper flex items-center space-x-4 md:space-x-6 mr-4">
                {/* Profile Icon */}
                <div className="profile-dropdown-wrapper">
                  <button
                    className="profile-btn flex flex-col items-center"
                    onClick={() => dispatch(setShowLoginModalTrue())}
                  >
                    <HiUser size={23} className="text-gray-500" />
                    <span className="text-sm text-gray-500 hidden md:block">
                      Profile
                    </span>
                  </button>

                  <div className="dropdown-menu">
                    <h3 className="dropdown-header">MY ACCOUNT</h3>
                    <div className="auth-buttons">
                      <button
                        onClick={() => dispatch(setShowLoginModalTrue())}
                        className="login-btn"
                      >
                        Login
                      </button>
                      <button
                        onClick={() => dispatch(setShowLoginModalTrue())}
                        className="signup-btn"
                      >
                        Sign Up
                      </button>
                    </div>
                  </div>
                </div>

                {/* Wishlist Icon */}
                <button
                  className="wishlist-btn flex flex-col items-center"
                  onClick={() => navigate("/wishlist")}
                >
                  <HiHeart size={23} className="text-gray-500" />
                  <span className="text-sm text-gray-500 hidden md:block">
                    Wishlist
                  </span>
                </button>

                {/* Cart Icon */}
                <button
                  className="cart-btn flex flex-col items-center"
                  onClick={() => navigate("/cart")}
                >
                  <HiShoppingCart size={23} className="text-gray-500" />
                  <span className="text-sm text-gray-500 hidden md:block">
                    Cart
                  </span>
                </button>
                <RegionDropdown />
              </div>
            )}
          </div>

          {/* User menu and icons */}
          <div className="xl:flex hidden justify-center items-center gap-6 mr-4">
            {isLogin ? (
              // When logged in, show Profile and Logout options
              <>
                <IconButton
                  className="animated-underline flex flex-col items-center"
                  onClick={handleMenuOpen}
                >
                  <HiUser size={23} className="text-gray-500" />
                  <span className="text-sm text-gray-500">
                    {user.firstName}
                  </span>
                </IconButton>

                {/* User menu for logged-in users */}
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                  disableScrollLock={true} // Disable scroll lock for better usability
                  className="pt-1"
                >
                  <MenuItem
                    onClick={() => {
                      navigate("/profile");
                      handleMenuClose();
                    }}
                  >
                    <AccountCircleIcon style={{ marginRight: 8 }} />
                    <p className="font-semibold">Profile</p>
                  </MenuItem>

                  <MenuItem
                    onClick={() => {
                      navigate("/orders");
                      handleMenuClose();
                    }}
                  >
                    <ListAltIcon style={{ marginRight: 8 }} />
                    <p className="font-semibold">Orders</p>
                  </MenuItem>

                  <MenuItem
                    onClick={() => {
                      navigate("/cart");
                      handleMenuClose();
                    }}
                  >
                    <ShoppingCartIcon style={{ marginRight: 8 }} />
                    <p className="font-semibold">Cart</p>
                  </MenuItem>
         

                  {user.isAdmin && (
                    <MenuItem
                      onClick={() => {
                        navigate("/admin/dashboard");
                        handleMenuClose();
                      }}
                    >
                      <AdminPanelSettingsIcon style={{ marginRight: 8 }} />
                      <p className="font-semibold">Admin</p>
                    </MenuItem>
                  )}
                  <MenuItem onClick={handleLogoutDialogOpen}>
                    <LogoutIcon style={{ marginRight: 8, color: "red" }} />
                    <p style={{ color: "red" }} className="font-semibold">
                      Logout
                    </p>
                  </MenuItem>
                </Menu>
              </>
            ) : (
              // When not logged in, show "My Account" with login and signup options
              <div className="profile-dropdown-wrapper">
                <button
                  className="profile-btn flex flex-col items-center"
                  onClick={() => dispatch(setShowLoginModalTrue())}
                >
                  <HiUser size={23} className="text-gray-500" />
                  <span className="text-sm text-gray-500">Profile</span>
                </button>

                <div className="dropdown-menu">
                  <h3 className="dropdown-header">MY ACCOUNT</h3>
                  <div className="auth-buttons">
                    <button
                      onClick={() => dispatch(setShowLoginModalTrue())}
                      className="login-btn"
                    >
                      Login
                    </button>
                    <button
                      onClick={() => dispatch(setShowLoginModalTrue())}
                      className="signup-btn"
                    >
                      Sign Up
                    </button>
                  </div>
                </div>
              </div>
            )}

            <Link to="/wishlist" className="animated-underline">
              <MdFavorite size={24} className="ml-3 text-gray-500" />
              <span className="text-sm text-gray-500 capitalize">Wishlist</span>
            </Link>
            <Link to="/cart" className="flex flex-col">
              {isLogin && ( // Show Badge only if isLogin is true
                <Badge
                  badgeContent={itemCount}
                  color="primary"
                  invisible={itemCount === 0}
                ></Badge>
              )}
              <HiShoppingBag size={24} className="ml-1 text-gray-500" />
              <span className="text-sm text-gray-500 capitalize">Cart</span>
            </Link>
            <RegionDropdown />
          </div>
        </div>
        <div className="flex-grow px-4 mr-0 xl:hidden justify-center">
          <SearchBar />
        </div>
        <div className="pb-4 hidden xl:block">
          <NavigationList />
        </div>
      </nav>

      {/* Logout confirmation dialog */}
      <LogoutDialog
        open={logoutDialogOpen}
        handleClose={handleLogoutDialogClose}
        handleLogout={handleLogout}
      />

      {/* Left drawer for mobile navigation */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        disableScrollLock={true}
        sx={{
          "& .MuiDrawer-paper": {
            width: "fit-content",
            maxWidth: "320px",
            height: "100vh", // Full height
            background: "#fef8f5",
            color: "#232222",
            boxShadow: "0 8px 16px rgba(0, 0, 0, 0.2)",
            borderTopRightRadius: "24px",
            borderBottomRightRadius: "24px",
            padding: "16px",
          },
        }}
      >
        <div className="flex flex-col gap-6">
          {/* Close Icon */}
          <div className="flex justify-end">
            <IconButton
              onClick={toggleDrawer(false)}
              aria-label="close"
              size="large"
            >
              <CloseIcon sx={{ color: "#b87253" }} />
            </IconButton>
          </div>

          {/* Menu Title */}
          <div className="text-center mb-4">
            <h1 className="heading-font text-2xl font-bold text-b87253">
              Menu
            </h1>
          </div>

          {/* Links */}
          {[
            { label: "Home", to: "/" },
            { label: "Profile", to: "/profile" },
            { label: "Shop", to: "/shop" },
          ].map((item, index) => (
            <Link
              key={index}
              onClick={toggleDrawer(false)}
              to={item.to}
              className="text-lg font-medium tracking-wide text-gray-800 relative group pl-4 cursive-font"
            >
              <span className="block group-hover:text-b87253 transition-all duration-300">
                {item.label}
              </span>
              <span className="absolute bottom-0 left-0 w-0 h-1 bg-b87253 rounded-full transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          {/* Custom Category Accordion */}
          <div className="space-y-2">
            <div className="flex flex-col justify-center">
              <button
                onClick={() => setAccordionOpen(!accordionOpen)}
                className="text-lg font-medium text-gray-800 pl-4 group focus:outline-none flex items-center"
              >
                <span className="group-hover:text-b87253 transition-all duration-300">
                  Category
                </span>
                <span
                  className={`ml-auto transform transition-all duration-300 ${
                    accordionOpen ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <FaChevronDown className="text-[#b87253] text-sm" />
                </span>
              </button>
              {accordionOpen && (
                <div className="pl-4 space-y-2">
                  {[
                    { label: "Best Seller", to: "/shop/best-seller" },
                    { label: "Rings", to: "/shop/rings" },
                    { label: "Earrings", to: "/shop/earrings" },
                    { label: "Bangles", to: "/shop/bangles" },
                    { label: "Bracelet", to: "/shop/bracelets" },
                    { label: "Necklace", to: "/shop/necklace" },
                    { label: "Nose Pins", to: "/shop/nose-pins" },
                    { label: "Bridal Sets", to: "/shop/bridal-sets" },
                    { label: "Head Jewelry", to: "/shop/head-jewelry" },
                    { label: "Mangalsutra", to: "/shop/mangalsutras" },
                    { label: "Pendant Sets", to: "/shop/pendantSets" },
                    { label: "Anklets", to: "/shop/anklets" },
                    { label: "Brouche", to: "/shop/brouche" },
                    { label: "Toe Rings", to: "/shop/toe-rings" },
                    { label: "Home Decors", to: "/shop/home-decor" },
                    {
                      label: "Pooja Accessories",
                      to: "/shop/poojaAccessories",
                    },
                    { label: "Kids", to: "/shop/kid" },
                  ].map((category, index) => (
                    <Link
                      key={index}
                      onClick={toggleDrawer(false)}
                      to={category.to}
                      className="block text-md font-medium text-gray-800 mt-4 mb-2 pl-0 hover:text-b87253"
                    >
                      {category.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Contact Link */}
          <a
            onClick={toggleDrawer(false)}
            href="https://wa.me/919591791000"
            target="_blank"
            rel="noopener noreferrer"
            className="text-lg font-medium tracking-wide text-gray-800 relative group pl-4 cursive-font"
          >
            <span className="block group-hover:text-b87253 transition-all duration-300">
              Contact
            </span>
            <span className="absolute bottom-0 left-0 w-0 h-1 bg-b87253 rounded-full transition-all duration-300 group-hover:w-full" />
          </a>

          {/* Footer */}
          <div className="mt-8 border-t pt-4 border-gray-300">
            <p className="cursive-font text-center text-sm text-gray-600">
              © 2024 DKRAJ. All rights reserved.
            </p>
          </div>
        </div>
      </Drawer>

      {/* Authentication modal */}
      <AuthModel
        handleCloseAuthModal={handleCloseAuthModal}
        showLoginModal={showLoginModal}
      />
    </>
  );
};
