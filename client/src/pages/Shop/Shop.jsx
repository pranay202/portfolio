import { useCallback, useContext, useEffect, useRef, useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { ProductCard } from "./ProductCard";
import { BsFilter } from "react-icons/bs";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import { ClientIPContext } from "../../context/ClientIPContext";
import { CurrencyContext } from "../../context/CurrencyContext";
import { Loader } from "../../components/Global/Loader";
import { API_URL } from "../../config/api.config";

// const API_URL = import.meta.env.VITE_API_URL;

export const Shop = () => {
  // const [products, setProducts] = useState([]);
  // const [page, setPage] = useState(1);
  // const [loading, setLoading] = useState(false);
  // const [hasMore, setHasMore] = useState(true);
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  const [selectedPrice, setSelectedPrice] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState([]);
  const [selectedsubCategory, setSelectedsubCategory] = useState([]);
  const [selectedGender, setSelectedGender] = useState([]);
  const [sortOption, setSortOption] = useState("newest");

  const clientIP = useContext(ClientIPContext);

  //Currency Symbol Based On IP Address
  const { currencySymbol, country } = useContext(CurrencyContext);

  const observerRef = useRef(null);

  const categories = [
    { value: "bangles", label: "Bangles" },
    { value: "bracelets", label: "Bracelet" },
    { value: "headJewelleries", label: "Head Jewelry" },
    { value: "earrings", label: "Earrings" },
    { value: "rings", label: "Rings" },
    { value: "anklets", label: "Anklets" },
    { value: "brouche", label: "Brouche" },
    { value: "mangalsutras", label: "Mangalsutras" },
    { value: "necklace", label: "Necklace" },
    { value: "nosePins", label: "Nose pins" },
    { value: "toeRings", label: "Toe Rings" },
    { value: "homeDecors", label: "Home Decors" },
    { value: "kid", label: "Kids" },
    { value: "pendantSets", label: "Pendant Sets" },
    { value: "poojaAccessories", label: "Pooja Accessories" },
  ];

  const subCategories = [
    { value: "cocktailRings", label: "Cocktail Rings" },
    { value: "solitaireRings", label: "Solitaire Rings" },
    { value: "casualRings", label: "Casual Rings" },
    { value: "haathPhool", label: "Haath Phool" },
    { value: "danglers", label: "Danglers" },
    { value: "solitaire", label: "Solitaire" },
    { value: "studs", label: "Studs" },
    { value: "maangTikka", label: "Maang Tikka" },
    { value: "headBands", label: "Head Bands" },
    { value: "onlyPendants", label: "Only Pendants" },
    { value: "pendantsWithEarrings", label: "Pendants With Earrings" },
    { value: "weddingSets", label: "Wedding Sets" },
    { value: "onlyNecklaces", label: "Only Necklaces" },
    { value: "chainsWithPendants", label: "Chain With Pendants" },
    { value: "nazaria", label: "Nazaria" },
  ];

  const genderOptions = [
    { value: "men", label: "Men" },
    { value: "women", label: "Women" },
    { value: "kids", label: "Kids" },
  ];

  const getPriceRanges = () => {
    let priceValues = [];

    if (country === "IN") {
      priceValues = [10000, 20000, 30000, 40000, 50000]; // INR fixed values
    } else if (country === "QA") {
      priceValues = [400, 800, 1200, 1700, 2100]; // QAR fixed values
    } else {
      priceValues = [300, 600, 900, 1200, 1500]; // USD fixed values
    }

    return [
      {
        value: `${priceValues[0]}`,
        label: `Below ${currencySymbol} ${priceValues[0].toLocaleString()}`,
      },
      {
        value: `${priceValues[0]}-${priceValues[1]}`,
        label: `${currencySymbol} ${priceValues[0].toLocaleString()} - ${currencySymbol} ${priceValues[1].toLocaleString()}`,
      },
      {
        value: `${priceValues[1]}-${priceValues[2]}`,
        label: `${currencySymbol} ${priceValues[1].toLocaleString()} - ${currencySymbol} ${priceValues[2].toLocaleString()}`,
      },
      {
        value: `${priceValues[2]}-${priceValues[3]}`,
        label: `${currencySymbol} ${priceValues[2].toLocaleString()} - ${currencySymbol} ${priceValues[3].toLocaleString()}`,
      },
      {
        value: `${priceValues[3]}-${priceValues[4]}`,
        label: `${currencySymbol} ${priceValues[3].toLocaleString()} and above`,
      },
    ];
  };

  const priceRanges = getPriceRanges(); // Call the function to get the array

  const sortOptions = [
    { value: "name", label: "Name" },
    { value: "price", label: "Price ( Ascending )" },
    { value: "newest", label: "Newest" },
    { value: "oldest", label: "Oldest" },
  ];

  const fetchProducts = async ({ pageParam = 1 }) => {
    const query = new URLSearchParams({
      page: pageParam,
      limit: 24,
      price: selectedPrice.length ? selectedPrice.join(",") : "",
      category: selectedCategory.join(","),
      subCategory: selectedsubCategory.join(","),
      gender: selectedGender.join(","),
      sort: sortOption,
    });

    const response = await fetch(
      `${API_URL}/api/v2/product/products?${query.toString()}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "x-forwarded-for": clientIP,
        },
      },
    );

    if (!response.ok) throw new Error("Failed to fetch products");

    const data = await response.json();
    return {
      products: data.products,
      nextPage:
        data.pagination.page < data.pagination.totalPages
          ? pageParam + 1
          : null,
    };
  };

  //Using React Query for caching and infinite scrolling
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: [
        "products",
        selectedPrice,
        selectedCategory,
        selectedsubCategory,
        selectedGender,
        sortOption,
        clientIP,
      ],
      queryFn: fetchProducts,
      getNextPageParam: (lastPage) => lastPage.nextPage,
      enabled: !!clientIP, // Only run when clientIP is available
      staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    });

  /// Infinite scrolling observer
  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setTimeout(() => fetchNextPage(), 300);
        }
      },
      { threshold: 0.85 },
    );

    if (observerRef.current) observer.observe(observerRef.current);

    return () => {
      if (observerRef.current) observer.unobserve(observerRef.current);
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const handleFilterChange = (filterType, value) => {
    const updateFilter = (currentFilter) => {
      return currentFilter.includes(value)
        ? currentFilter.filter((item) => item !== value)
        : [...currentFilter, value];
    };

    switch (filterType) {
      case "price":
        setSelectedPrice(updateFilter(selectedPrice));
        break;
      case "category":
        setSelectedCategory(updateFilter(selectedCategory));
        break;
      case "subCategory":
        setSelectedsubCategory(updateFilter(selectedsubCategory));
        break;
      case "gender":
        setSelectedGender(updateFilter(selectedGender));
        break;
      default:
        break;
    }
  };

  const allProducts = data?.pages?.flatMap((page) => page.products) || [];

  const sortedProducts = [...allProducts].sort((a, b) => {
    // Always push sold-out products (stock = 0) to the end
    const aZero = Number(a.stock) === 0;
    const bZero = Number(b.stock) === 0;

    if (aZero && !bZero) return 1; // a should come after b
    if (!aZero && bZero) return -1; // a should come before b

    // Normal sorting logic
    return 0;
  });

  return (
    // <div className="min-h-screen pt-36 md:pt-40 pb-24 flex flex-col">
    //   <div className="pl-2">
    //     <Breadcrumb />
    //   </div>
    //   <div className="flex-grow flex relative">
    //     <div className="md:hidden absolute top-28 left-5 z-20">
    //       <button
    //         onClick={() => setIsFilterVisible(!isFilterVisible)}
    //         className="flex items-center space-x-2 border-2 px-4 py-1 rounded-3xl border-black border-opacity-40"
    //       >
    //         <BsFilter className="text-2xl text-gray-700" />
    //         <span className="heading-font text-gray-700 font-semibold text-md">
    //           Filters
    //         </span>{" "}
    //         {/* Add text */}
    //       </button>
    //     </div>

    //     {/* Sidebar Filters */}
    //     {/* Blur effect when filter is visible */}
    //     {isFilterVisible && (
    //       <div
    //         className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md z-30"
    //         onClick={() => setIsFilterVisible(false)} // Close the filter when clicking outside
    //       ></div>
    //     )}
    //     <div
    //       className={`xl:w-1/5 md:w-2/5 py-5 h-full md:flex flex-col fixed md:relative bg-white md:bg-transparent border-r border-gray-300 z-40 md:z-0 transition-all duration-500 ${
    //         isFilterVisible ? "left-0 top-24" : "-left-full"
    //       } md:left-0`}
    //       style={{ maxHeight: "100vh" }}
    //     >
    //       {/* Custom styles for hiding scrollbar */}
    //       <style>{`
    //         .scrollbar-hide::-webkit-scrollbar {
    //           display: none;
    //         }
    //         .scrollbar-hide {
    //           -ms-overflow-style: none;
    //           scrollbar-width: none;
    //         }
    //       `}</style>
    //       <div className="bg-transparent heading-font font-bold px-4 py-3 text-2xl rounded-t-lg border-b border-gray-300">
    //         Filters
    //       </div>
    //       <div className="flex flex-col bg-transparent rounded-lg overflow-y-scroll max-h-[calc(100vh-12rem)] md:max-h-[calc(100vh-18rem)] scrollbar-hide">
    //         <div className="py-4 px-5 space-y-4">
    //           {/* Sort Dropdown */}
    //           <div>
    //             <p className="heading-font font-semibold text-lg">Sort By</p>
    //             <select
    //               value={sortOption}
    //               onChange={(e) => setSortOption(e.target.value)}
    //               className="cursive-font mt-1 block w-full p-2 border border-gray-300 rounded-md cursor-pointer"
    //             >
    //               {sortOptions.map((option) => (
    //                 <option key={option.value} value={option.value}>
    //                   {option.label}
    //                 </option>
    //               ))}
    //             </select>
    //           </div>

    //           {/* Price Filter */}
    //           <div>
    //             <p className="heading-font font-semibold text-lg">Price</p>
    //             <div className="flex flex-col space-y-1">
    //               {priceRanges.map((e) => (
    //                 <label key={e.value} className="flex items-center">
    //                   <input
    //                     type="checkbox"
    //                     className="form-checkbox text-blue-500 rounded"
    //                     onChange={() => handleFilterChange("price", e.value)}
    //                     checked={selectedPrice.includes(e.value)}
    //                   />
    //                   <span className="ml-2 cursive-font">{e.label}</span>
    //                 </label>
    //               ))}
    //             </div>
    //           </div>
    //           {/* Category Filter */}
    //           <div>
    //             <p className="heading-font font-semibold text-lg">Category</p>
    //             <div className="flex flex-col space-y-1">
    //               {categories.map((e) => (
    //                 <label key={e.value} className="flex items-center">
    //                   <input
    //                     type="checkbox"
    //                     className="form-checkbox text-blue-500 rounded"
    //                     onChange={() => handleFilterChange("category", e.value)}
    //                     checked={selectedCategory.includes(e.value)}
    //                   />
    //                   <span className="ml-2 cursive-font">{e.label}</span>
    //                 </label>
    //               ))}
    //             </div>
    //           </div>
    //           {/* Sub Category Filter */}
    //           <div>
    //             <p className="heading-font font-semibold text-lg">
    //               Sub Category
    //             </p>
    //             <div className="flex flex-col space-y-1">
    //               {subCategories.map((e) => (
    //                 <label key={e.value} className="flex items-center">
    //                   <input
    //                     type="checkbox"
    //                     className="form-checkbox text-blue-500 rounded"
    //                     onChange={() =>
    //                       handleFilterChange("subCategory", e.value)
    //                     }
    //                     checked={selectedsubCategory.includes(e.value)}
    //                   />
    //                   <span className="ml-2 cursive-font">{e.label}</span>
    //                 </label>
    //               ))}
    //             </div>
    //           </div>
    //           {/* Gender Filter */}
    //           <div>
    //             <p className="heading-font font-semibold text-lg">Gender</p>
    //             <div className="flex flex-col space-y-1">
    //               {genderOptions.map((e) => (
    //                 <label key={e.value} className="flex items-center">
    //                   <input
    //                     type="checkbox"
    //                     className="form-checkbox text-blue-500 rounded"
    //                     onChange={() => handleFilterChange("gender", e.value)}
    //                     checked={selectedGender.includes(e.value)}
    //                   />
    //                   <span className="ml-2 cursive-font">{e.label}</span>
    //                 </label>
    //               ))}
    //             </div>
    //           </div>
    //         </div>
    //         {/* Reset and Apply Filters Buttons */}
    //         <div className="p-4 pb-0 border-t border-gray-300 bg-white sticky bottom-0 flex justify-between space-x-2">
    //           <button
    //             className="heading-font text-xs w-full md:w-1/2 px-1 md:py-2 md:px-2 bg-red-500 text-white font-bold rounded-lg shadow-md hover:bg-red-600 transition duration-300"
    //             onClick={() => {
    //               setSelectedPrice([]);
    //               setSelectedCategory([]);
    //               setSelectedGender([]);
    //               setSortOption("newest");
    //               //setPage(1);
    //               setIsFilterVisible(false);
    //             }}
    //           >
    //             Reset Filters
    //           </button>
    //           <button
    //             className="heading-font text-xs w-full md:hidden px-2 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
    //             onClick={() => setIsFilterVisible(false)}
    //           >
    //             Apply Filters
    //           </button>
    //         </div>
    //       </div>
    //     </div>

    //     {/* Product Grid */}
    //     <div className="md:w-4/4 w-full h-full pt-5 px-auto">
    //       {/* Show Loader only during initial load */}
    //       {isLoading && (
    //         <div className="flex justify-center items-center h-40">
    //           {/* <h1 className="heading-font text-lg font-semibold">Loading Products...</h1> */}
    //           <Loader />
    //         </div>
    //       )}

    //       {/* Render content only after loading is finished */}
    //       {!isLoading && (
    //         <div>
    //           {/* Product Grid */}
    //           <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-0 md:gap-1 mb-8 place-items-center">
    //             {data?.pages
    //               .flatMap((page) => page.products)
    //               .map((product) => (
    //                 <ProductCard key={product._id} product={product} />
    //               ))}
    //           </div>

    //           {/* Infinite Scroll Loader */}
    //           {isFetchingNextPage && (
    //             <div className="text-center">
    //               <h1 className="heading-font">Loading more products...</h1>
    //             </div>
    //           )}

    //           {/* Intersection Observer Target */}
    //           <div ref={observerRef} className="h-10 w-full"></div>

    //           {/* Show "No more products to show" only when there's no next page */}
    //           {!hasNextPage &&
    //             !isFetchingNextPage &&
    //             data?.pages.length > 0 && (
    //               <div className="cursive-font text-center py-6">
    //                 <p>No more products to show.</p>
    //               </div>
    //             )}
    //         </div>
    //       )}
    //     </div>
    //   </div>
    // </div>

    <div className="min-h-screen pt-36 md:pt-40 pb-24 flex flex-col">
      <div className="pl-2">
        <Breadcrumb />
      </div>

      <div className="flex-grow flex relative">
        {/* Mobile Filter Toggle Button */}
        <div className="md:hidden absolute top-5 left-5 z-20">
          <button
            onClick={() => setIsFilterVisible(!isFilterVisible)}
            className="flex items-center space-x-2 border-2 px-4 py-1 rounded-3xl border-black border-opacity-40 bg-white"
          >
            <BsFilter className="text-2xl text-gray-700" />
            <span className="heading-font text-gray-700 font-semibold text-md">
              Filters
            </span>
          </button>
        </div>

        {/* Overlay for mobile filter */}
        {isFilterVisible && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-md z-30"
            onClick={() => setIsFilterVisible(false)}
          ></div>
        )}

        {/* Sidebar Filters */}
        <div
          className={`xl:w-1/5 md:w-2/5 md:py-5 md:flex flex-col bg-white md:bg-transparent border-r border-gray-300 z-40 md:z-0 transition-all duration-500 ${
            isFilterVisible
              ? "fixed top-0 left-0 pt-16 h-screen"
              : "fixed -left-full top-0"
          } md:sticky md:top-36 md:pt-5`}
          style={{
            maxHeight: isFilterVisible ? "none" : "calc(100vh - 9rem)",
          }}
        >
          <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

          <div className="bg-transparent heading-font font-bold px-4 py-3 text-2xl rounded-t-lg border-b border-gray-300">
            Filters
          </div>

          <div
            className="flex flex-col bg-transparent rounded-lg overflow-y-scroll scrollbar-hide"
            style={{
              maxHeight: isFilterVisible ? "calc(100vh - 180px)" : "100%",
            }}
          >
            <div className="py-4 px-5 space-y-4">
              {/* Sort Dropdown */}
              <div>
                <p className="heading-font font-semibold text-lg">Sort By</p>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="cursive-font mt-1 block w-full p-2 border border-gray-300 rounded-md cursor-pointer"
                >
                  {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Filter */}
              <div>
                <p className="heading-font font-semibold text-lg">Price</p>
                <div className="flex flex-col space-y-1">
                  {priceRanges.map((e) => (
                    <label key={e.value} className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox text-blue-500 rounded"
                        onChange={() => handleFilterChange("price", e.value)}
                        checked={selectedPrice.includes(e.value)}
                      />
                      <span className="ml-2 cursive-font">{e.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <p className="heading-font font-semibold text-lg">Category</p>
                <div className="flex flex-col space-y-1">
                  {categories.map((e) => (
                    <label key={e.value} className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox text-blue-500 rounded"
                        onChange={() => handleFilterChange("category", e.value)}
                        checked={selectedCategory.includes(e.value)}
                      />
                      <span className="ml-2 cursive-font">{e.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Sub Category Filter */}
              <div>
                <p className="heading-font font-semibold text-lg">
                  Sub Category
                </p>
                <div className="flex flex-col space-y-1">
                  {subCategories.map((e) => (
                    <label key={e.value} className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox text-blue-500 rounded"
                        onChange={() =>
                          handleFilterChange("subCategory", e.value)
                        }
                        checked={selectedsubCategory.includes(e.value)}
                      />
                      <span className="ml-2 cursive-font">{e.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Gender Filter */}
              <div>
                <p className="heading-font font-semibold text-lg">Gender</p>
                <div className="flex flex-col space-y-1">
                  {genderOptions.map((e) => (
                    <label key={e.value} className="flex items-center">
                      <input
                        type="checkbox"
                        className="form-checkbox text-blue-500 rounded"
                        onChange={() => handleFilterChange("gender", e.value)}
                        checked={selectedGender.includes(e.value)}
                      />
                      <span className="ml-2 cursive-font">{e.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Reset and Apply Buttons */}
            <div className="p-4 pb-0 border-t border-gray-300 bg-white sticky bottom-0 flex justify-between space-x-2">
              <button
                className="heading-font text-xs w-full md:w-1/2 px-1 md:py-2 md:px-2 bg-red-500 text-white font-bold rounded-lg shadow-md hover:bg-red-600 transition duration-300"
                onClick={() => {
                  setSelectedPrice([]);
                  setSelectedCategory([]);
                  setSelectedGender([]);
                  setSortOption("newest");
                  setIsFilterVisible(false);
                }}
              >
                Reset Filters
              </button>
              <button
                className="heading-font text-xs w-full md:hidden px-2 py-2 bg-blue-500 text-white font-bold rounded-lg shadow-md hover:bg-blue-600 transition duration-300"
                onClick={() => setIsFilterVisible(false)}
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="md:w-4/4 w-full h-full pt-12 md:pt-5 px-auto">
          {isLoading && (
            <div className="flex justify-center items-center h-40">
              <Loader />
            </div>
          )}

          {!isLoading && (
            <div>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 gap-0 md:gap-1 mb-8 place-items-center">
                {/* {data?.pages
                  .flatMap((page) => page.products)
                  .map((product) => (
                    <ProductCard key={product._id} product={product} />
                  ))} */}

                {sortedProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>

              {isFetchingNextPage && (
                <div className="text-center">
                  <h1 className="heading-font">Loading more products...</h1>
                </div>
              )}

              <div ref={observerRef} className="h-10 w-full"></div>

              {!hasNextPage &&
                !isFetchingNextPage &&
                data?.pages.length > 0 && (
                  <div className="cursive-font text-center py-6">
                    <p>No more products to show.</p>
                  </div>
                )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
