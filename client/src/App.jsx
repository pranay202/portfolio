import { useContext, useEffect, useState } from "react";
import { Route, Routes, useSearchParams } from "react-router-dom";
import { Home } from "./pages/Home/Home";
import { useDispatch, useSelector } from "react-redux";
import { Navbar } from "./components/Navbar/Navbar";
import { Footer } from "./components/Footer/Footer";
import { ScrollToTop } from "./components/Global/ScrollToTop";
import { CookieConsentModal } from "./components/Global/CookieConsentModal";
import { ClientIPContext } from "./context/ClientIPContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { Toaster } from "react-hot-toast";

import { Cart } from "./pages/Cart/Cart";
import { NotFound } from "./pages/NotFound/NotFound";
import { Success } from "./pages/Success/Success";
import { Profile } from "./pages/Profile/Profile";
import { EditProfile } from "./pages/EditProfile/EditProfile";
import { UserOrders } from "./pages/Orders/UserOrders";
import { Wishlist } from "./pages/Wishlist/Wishlist";
import { Product } from "./pages/Product/Product";
import { Shop } from "./pages/Shop/Shop";
import { Checkout } from "./pages/Checkout/Checkout";
import { Payment } from "./pages/Checkout/Payment";
import { Dashboard } from "./pages/Admin/Dashboard";
import { DrawerNavigation } from "./pages/Admin/DrawerNavigation";
import { AddProduct } from "./pages/Admin/AddProduct";
import { Products } from "./pages/Admin/Products";
import { EditProduct } from "./pages/Admin/EditProduct";
import { Orders } from "./pages/Admin/Orders";
import { UserOrder } from "./pages/Orders/UserOrder";
import { verify, getUser } from "./actions/userActions";
import { WelcomeModal } from "./components/Global/WelcomeModal";
import About from "./pages/Footer/About";
import Faq from "./pages/Footer/Faq";

import Earring from "./pages/Category/Earring";
import Bangles from "./pages/Category/Bangles";
import Bracelet from "./pages/Category/Bracelet";
import BridalSets from "./pages/Category/BridalSets";
import HeadJewel from "./pages/Category/HeadJewel";
import MangalSutra from "./pages/Category/MangalSutra";
import Necklace from "./pages/Category/Necklace";
import NosePin from "./pages/Category/NosePin";
import Pendants from "./pages/Category/Pendants";
import Rings from "./pages/Category/Rings";
import CategoryPage from "./pages/ShopByGender/CategoryPage";
import BestSeller from "./pages/Category/BestSeller";
import PaymentSuccess from "./pages/Payment/PaymentSuccess";
import GemCollection from "./pages/Category/GemCollection";
import TrendingCategoryProduct from "./pages/Category/TrendingCategoryProduct";
import PrivacyPolicy from "./pages/Footer/PrivacyPolicy";
import OrderParticularAdmin from "./pages/Admin/OrderParticularAdmin";
import DeliveryDetails from "./pages/Product/DeliveryDetails";
import AllUsers from "./pages/Admin/AllUsers";
import ComingSoon from "./pages/ComingSoon";
import TotalSales from "./pages/Admin/TotalSales";
import SearchResult from "./pages/SearchBar/SearchResult";
import ToeRings from "./pages/Category/ToeRings";
import Anklets from "./pages/Category/Anklets";
import HomeDecor from "./pages/Category/HomeDecor";
import WhatsappIcon from "./components/Global/WhatsappIcon";
import ConversionRatePage from "./pages/Admin/ConversionRatePage";
import ForgotPassword from "./components/Navbar/ForgotPassword";
import { CurrencyContext } from "./context/CurrencyContext";
import Fallback from "./pages/FallBack";
import { Loader } from "lucide-react";
import { ReturnOrders } from "./pages/Admin/ReturnOrders";
import ReturnOrderParticularAdmin from "./pages/Admin/ReturnOrderParticularAdmin";
import { Growth } from "./pages/Admin/Growth";
import AddDiscount from "./pages/Admin/AddDiscount";
import { CancelledOrders } from "./pages/Admin/CancelledOrders";
import CancelledOrderParticularAdmin from "./pages/Admin/CancelledOrderParticularAdmin";
import PoojaAccessories from "./pages/Category/PoojaAccessories";
import Kid from "./pages/Category/Kid";
import Reports from "./pages/Admin/Reports";
import SalesReport from "./pages/Admin/SalesReport";
import { verifyLoginRequest } from "./slices/userSlice";
import Danglers from "./pages/Category/Danglers";
import CocktailRings from "./pages/Category/CocktailRings";
import WeddingSets from "./pages/Category/WeddingSets";
import MOP from "./pages/Category/MOP";
import { ContactUs } from "./pages/Footer/ContactUs";
import { getCart } from "./actions/cartActions";
import Brouche from "./pages/Category/Brouche";

const queryClient = new QueryClient();

if (!localStorage.getItem("region")) {
  localStorage.setItem("region", "india");
}

function App() {
  const { isLogin } = useSelector((state) => state.user);

  // const clientIP = useContext(ClientIPContext);

  const dispatch = useDispatch();

  const { country, loading } = useContext(CurrencyContext);

  useEffect(() => {
    if (!isLogin) {
      dispatch(getUser());
    }
  }, [isLogin, dispatch]); // ✅ Now it will only run when isLogin changes

  //useEffect(() => {
  // const clearLocalStorage = () => {
  //  console.log("Clearing localStorage");
  //   localStorage.clear();
  // };

  // const intervalId = setInterval(clearLocalStorage, 3600000);

  // return () => clearInterval(intervalId);
  // }, []);

  // useEffect(() => {
  //   const verifyAuth = () => {
  //     dispatch(verify());
  //   };
  //   verifyAuth();
  // }, [dispatch]);

  useEffect(() => {
    if (!isLogin) {
      // ✅ Prevent unnecessary calls
      dispatch(verifyLoginRequest());
      dispatch(verify());
    }
  }, [isLogin, dispatch]);

  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const token = localStorage.getItem("token");
  const clientIP = useContext(ClientIPContext);

  useEffect(() => {
    if (token) {
      const fetchCart = async () => {
        await dispatch(getCart(clientIP));
      };

      fetchCart();
    }
  }, [dispatch, token]);

  // if (loading) {
  //   return <Loader />;
  // }

  // =======================================================================

  // navigation part as per ip of country
  // useEffect(() => {
  //   if (!country) return;

  //   const currentDomain = window.location.hostname;

  //   if (country === "QAR") {
  //     if (currentDomain !== "staging.qatar.dkrajjewels.com") {
  //       window.location.href = `https://staging.qatar.dkrajjewels.com${location.pathname}`;
  //     }
  //   } else if (country === "IN") {
  //     if (currentDomain !== "staging.india.dkrajjewels.com") {
  //       window.location.href = `https://staging.india.dkrajjewels.com${location.pathname}`;
  //     }
  //   } else {
  //     if (currentDomain !== "staging.dkrajjewels.com") {
  //       window.location.href = `https://staging.dkrajjewels.com${location.pathname}`;
  //     }
  //   }
  // }, [country, location.pathname]);

  // ==========================================================================

  // if (country !== "QA") {
  //   return <Fallback />;
  // }

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ScrollToTop />

        <Navbar />
        <WhatsappIcon />
        <Routes>
          <Route path="*" element={<NotFound />} />

          <Route exact path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/success" element={<Success />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/profile/edit" element={<EditProfile />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/orders" element={<UserOrders />} />
          <Route path="/order/:orderID" element={<UserOrder />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/shop/product/:productID" element={<Product />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/shop/gender/:gender" element={<CategoryPage />} />
          <Route
            path="/admin/dashboard"
            element={<Dashboard toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/add-product"
            element={<AddProduct toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/products"
            element={<Products toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/product/edit/:productID"
            element={<EditProduct toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/orders"
            element={<Orders toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/return-orders"
            element={<ReturnOrders toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/conversionratepage"
            element={<ConversionRatePage toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/order/edit-order/:orderId"
            element={<OrderParticularAdmin toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/return/edit-return/:orderId"
            element={<ReturnOrderParticularAdmin toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/payment/payment-success/:paymentId"
            element={<PaymentSuccess toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/allusers"
            element={<AllUsers toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/totalsales"
            element={<TotalSales toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/growth"
            element={<Growth toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/add-discount"
            element={<AddDiscount toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/cancelled-orders"
            element={<CancelledOrders toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/cancelled/edit-cancelled/:orderId"
            element={
              <CancelledOrderParticularAdmin toggleDrawer={toggleDrawer} />
            }
          />
          <Route
            path="/admin/reports"
            element={<Reports toggleDrawer={toggleDrawer} />}
          />
          <Route
            path="/admin/sales-report"
            element={<SalesReport toggleDrawer={toggleDrawer} />}
          />

          <Route path="/shop/best-sellers" element={<BestSeller />} />
          <Route path="/shop/bangles" element={<Bangles />} />
          <Route path="/shop/bracelets" element={<Bracelet />} />
          <Route path="/shop/head-jewelry" element={<HeadJewel />} />
          <Route path="/shop/earrings" element={<Earring />} />
          <Route path="/shop/bridal-sets" element={<BridalSets />} />
          <Route path="/shop/rings" element={<Rings />} />
          <Route path="/shop/mangalsutras" element={<MangalSutra />} />
          <Route path="/shop/necklace" element={<Necklace />} />
          <Route path="/shop/nose-pins" element={<NosePin />} />
          <Route path="/shop/mop" element={<MOP />} />
          <Route path="/shop/pendantSets" element={<Pendants />} />
          <Route path="/shop/toe-rings" element={<ToeRings />} />
          <Route path="/shop/anklets" element={<Anklets />} />
          <Route path="/shop/brouche" element={<Brouche />} />
          <Route path="/shop/home-decor" element={<HomeDecor />} />
          <Route path="/shop/poojaAccessories" element={<PoojaAccessories />} />
          <Route path="/shop/kid" element={<Kid />} />
          <Route path="/shop/gemcollection" element={<GemCollection />} />
          <Route path="/shop/danglers" element={<Danglers />} />
          <Route path="/shop/cocktail-rings" element={<CocktailRings />} />
          <Route path="/shop/wedding-sets" element={<WeddingSets />} />
          <Route path="/shop/:trending" element={<TrendingCategoryProduct />} />
          {/* <Route path="/shop/:price" element={<PriceCategory />} /> */}

          <Route path="/about-us" element={<About />} />
          <Route path="/faq-dkraj" element={<Faq />} />
          <Route path="/privacypolicy-dkraj" element={<PrivacyPolicy />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/delivery-details" element={<DeliveryDetails />} />
          <Route path="/comingsoon" element={<ComingSoon />} />
          <Route path="/search" element={<SearchResult />} />
        </Routes>

        <Footer />

        <DrawerNavigation drawerOpen={drawerOpen} toggleDrawer={toggleDrawer} />

        <WelcomeModal />
        <CookieConsentModal />

        <Toaster
          position="top-center"
          reverseOrder={false}
          gutter={12}
          toastOptions={{
            className: "",
            duration: 3000,
            style: {
              background: "linear-gradient(135deg, #f9f7f5, #fef8f5)",
              color: "#b87253",
              fontFamily: "Outfit, sans-serif",
              fontSize: "16px",
              borderRadius: "12px",
              padding: "16px",
              boxShadow: "0 8px 16px rgba(0, 0, 0, 0.15)",
              border: "1px solid #b87253",
            },
            // Success Toast Options
            success: {
              duration: 4000,
              style: {
                background: "linear-gradient(135deg, #f9f7f5, #fff)",
                color: "#b87253",
                border: "1px solid #b87253",
                boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
              },
              iconTheme: {
                primary: "#b87253", // Success icon color
                secondary: "#eafaf1", // Background of icon
              },
            },
            // Error Toast Options
            error: {
              duration: 4000,
              style: {
                background: "linear-gradient(135deg, #f8d7da, #fbeae9)",
                color: "#721c24",
                border: "1px solid #f5c6cb",
                boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
              },
              iconTheme: {
                primary: "#721c24",
                secondary: "#fbeae9",
              },
            },
            // Info Toast Options (Optional)
            info: {
              duration: 4000,
              style: {
                background: "linear-gradient(135deg, #d1ecf1, #e6f7fa)",
                color: "#0c5460",
                border: "1px solid #bee5eb",
                boxShadow: "0 6px 12px rgba(0, 0, 0, 0.1)",
              },
              iconTheme: {
                primary: "#0c5460",
                secondary: "#e6f7fa",
              },
            },
          }}
        />
      </QueryClientProvider>
    </>
  );
}

export default App;
