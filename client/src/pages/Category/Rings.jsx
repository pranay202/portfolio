import React, { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "../../actions/productActions.js";
import { ProductCard } from "../Shop/ProductCard.jsx";
import { SlArrowDown } from "react-icons/sl";
import { BsFilter } from "react-icons/bs";
import FilterModal from "../Filter/FilterModal.jsx";
import { Loader } from "../../components/Global/Loader.jsx";
import { ClientIPContext } from "../../context/ClientIPContext.jsx";
import { getProductsSuccess } from "../../slices/productSlice.js";

const Rings = () => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preloading, setPreLoading] = useState(true);
  const [sortBy, setSortBy] = useState("Newest");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const { products, loading } = useSelector((state) => state.product);
  const clientIP = useContext(ClientIPContext);

  // Fetch products when component mounts
  useEffect(() => {
    const query = new URLSearchParams({
      page: 1,
      limit: 1000,
      category: "rings",
      //timestamp: Date.now(),  // Force new request each time
    }).toString();

    // Check if products are already cached in localStorage
    const cachedProducts = localStorage.getItem(`products_${query}`);
    const cachedTimestamp = localStorage.getItem(`products_${query}_timestamp`);

    // If cached data exists and is not expired, use it
    if (
      cachedProducts &&
      cachedTimestamp &&
      Date.now() - cachedTimestamp < 4 * 60 * 1000
    ) {
      dispatch(getProductsSuccess(JSON.parse(cachedProducts)));
    } else {
      // If no valid cache, dispatch to fetch products
      dispatch(getAllProducts(query, clientIP));
    }
  }, [dispatch, clientIP]);

  // Manage preloading state
  useEffect(() => {
    if (!loading && products.length >= 0) {
      setPreLoading(false); // Stop preloading once products are fetched
    }
  }, [loading, products]);

  // Update filteredProducts whenever products change
  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);

  const toggleModal = () => {
    setIsModalOpen(!isModalOpen);
  };

  // Sorting logic
  // const sortedProducts = [...filteredProducts].sort((a, b) => {
  //   if (sortBy === "Newest") {
  //     return new Date(b.createdAt) - new Date(a.createdAt); // Sort by newest first
  //   } else if (sortBy === "Oldest") {
  //     return new Date(a.createdAt) - new Date(b.createdAt); // Sort by oldest first
  //   } else if (sortBy === "Name") {
  //     return a.title.localeCompare(b.title); // Sort alphabetically by product title
  //   } else if (sortBy === "PriceLTH") {
  //     return parseFloat(a.sellingPrice) - parseFloat(b.sellingPrice); // Sort by selling price (ascending)
  //   } else if (sortBy === "PriceHTL") {
  //     return parseFloat(b.sellingPrice) - parseFloat(a.sellingPrice); // Sort by selling price (descending)
  //   }
  //   return 0;
  // });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    // Always push sold-out products (stock = 0) to the end
    const aZero = Number(a.stock) === 0;
    const bZero = Number(b.stock) === 0;

    if (aZero && !bZero) return 1; // a should come after b
    if (!aZero && bZero) return -1; // a should come before b

    // Normal sorting logic
    if (sortBy === "Newest") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (sortBy === "Oldest") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    } else if (sortBy === "Name") {
      return a.title.localeCompare(b.title);
    } else if (sortBy === "PriceLTH") {
      return parseFloat(a.sellingPrice) - parseFloat(b.sellingPrice);
    } else if (sortBy === "PriceHTL") {
      return parseFloat(b.sellingPrice) - parseFloat(a.sellingPrice);
    }
    return 0;
  });

  // Helper function to convert strings to camelCase
  const toCamelCase = (str) => {
    if (!str || typeof str !== "string") return ""; // Ensure it's a valid string
    if (/^[a-z]+([A-Z][a-z]*)*$/.test(str)) return str; // If already camelCase, return as is

    return str
      .trim()
      .toLowerCase()
      .replace(/[^a-zA-Z0-9\s]/g, " ") // Replace special characters with space
      .split(/\s+/)
      .map((word, index) =>
        index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
      )
      .join("");
  };

  // Filter logic
  const applyFilters = (filters) => {
    const priceRanges = {
      "<25000": (price) => price < 25000,
      "20000 to 30000": (price) => price >= 20000 && price <= 30000,
      "30000 to 40000": (price) => price >= 30000 && price <= 40000,
      ">40000": (price) => price > 40000,
    };

    const typeFilters = [
      "cocktailRings",
      "solitaireRings",
      "casualRings",
      "haathPhool",
    ];
    const genderFilters = ["men", "women", "kids"];

    const newFilteredProducts = products.filter((product) => {
      const matchesPrice =
        !filters.some((f) => priceRanges[f]) ||
        filters.some(
          (f) =>
            priceRanges[f] && priceRanges[f](parseFloat(product.sellingPrice))
        );

      const productSubCategory = toCamelCase(product.subCategory || "");
      console.log(productSubCategory);

      const matchesType =
        !filters.some((f) => typeFilters.includes(toCamelCase(f))) ||
        filters.some(
          (f) =>
            typeFilters.includes(toCamelCase(f)) &&
            productSubCategory === toCamelCase(f)
        );

      const matchesGender =
        !filters.some((f) => genderFilters.includes(f.toLowerCase())) ||
        filters.some(
          (f) =>
            genderFilters.includes(f.toLowerCase()) &&
            product.gender.toLowerCase() === f.toLowerCase()
        );

      return matchesPrice && matchesType && matchesGender;
    });

    console.log("Applied Filters:", filters);
    console.log("Filtered Products:", newFilteredProducts);

    setFilteredProducts(newFilteredProducts);
  };

  // Stop preloading once the banner image is loaded
  const handleImageLoad = () => {
    setPreLoading(false);
  };

  if (preloading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  // if (loading) {
  //   return <div>Loading...</div>;
  // }

  // if (error) {
  //   return <div>Error: {error}</div>;
  // }

  return (
    <div className="min-h-screen flex flex-col justify-start">
      {/* Hero Section */}
      <div className="relative w-full overflow-hidden group">
        <div className="flex transition-transform duration-500 ease-in-out">
          <div className="w-full flex-shrink-0 cursor-pointer mt-0">
            <img
              src="/assets/Category/Ring.webp"
              alt=""
              className="w-full h-auto object-contain mt-[6.4em] sm:mt-24 md:mt-40"
              onLoad={handleImageLoad}
            />
          </div>
        </div>
      </div>

      {/* Filter Button */}
      <div className="py-2 px-4 md:p-4 sticky-filter">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleModal}
              className="flex items-center border border-b87253 rounded-full px-4 py-2 text-b87253 hover:bg-b87253 transition"
            >
              <div className="flex cursive-font text-sm items-center justify-between gap-2">
                <span className="mr-2">
                  <BsFilter />
                </span>
                Filter{" "}
                <span className="pl-1">
                  <SlArrowDown size={10} />
                </span>
              </div>
            </button>

            <FilterModal
              isOpen={isModalOpen}
              toggleModal={toggleModal}
              applyFilters={applyFilters}
              category="rings"
            />
          </div>

          {/* Sort By Dropdown */}
          <div className="border border-b87253 rounded-full px-4 py-2 ml-auto flex items-center">
            <label
              htmlFor="sort"
              className="cursive-font text-[12px] sm:text-sm mr-2 text-b87253"
            >
              Sort By:
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="cursive-font text-sm px-4  text-b87253 bg-transparent hover:bg-b87253 transition"
            >
              <option value="Newest">Newest</option>
              <option value="Name">Name</option>
              <option value="PriceLTH">Price : Low to High</option>
              <option value="PriceHTL">Price : High to Low</option>
              <option value="Oldest">Oldest</option>
            </select>
          </div>
        </div>
      </div>

      {/* All Products */}
      <div className="w-full text-left mt-8 px-4 xl:px-14">
        <h2 className="heading-font text-[#b87253] text-2xl lg:text-3xl font-bold mb-4">
          All Products
        </h2>
        {loading && (
          <div className="text-center">
            <Loader />
          </div>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 place-items-center mt-10 md:px-8 max-w-7xl 2xl:mx-auto 2xl:gap-28">
          {!loading && sortedProducts.length === 0 ? (
            <div className="text-center text-gray-500 text-xl col-span-full">
              No products available.
            </div>
          ) : (
            sortedProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Rings;
