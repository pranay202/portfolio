import { useEffect, useState, useRef, useContext } from "react";
import { useSearchParams } from "react-router-dom";
import Fuse from "fuse.js";
import { useInfiniteQuery } from "@tanstack/react-query";
import { ProductCard } from "../Shop/ProductCard";
import { ClientIPContext } from "../../context/ClientIPContext";
import { CurrencyContext } from "../../context/CurrencyContext";
import { Loader } from "../../components/Global/Loader";
import { API_URL } from "../../config/api.config";

// const API_URL = import.meta.env.VITE_API_URL;

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const [filteredProducts, setFilteredProducts] = useState([]);
  const clientIP = useContext(ClientIPContext);
  const { currencySymbol, country } = useContext(CurrencyContext);
  const observerRef = useRef(null);

  const fetchProducts = async ({ pageParam = 1 }) => {
    try {
      const response = await fetch(
        `${API_URL}/api/v2/product/products?page=${pageParam}&limit=2000`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            "x-forwarded-for": clientIP,
          },
        }
      );

      if (!response.ok) throw new Error("Failed to fetch products");

      const data = await response.json();

      console.log(`🔍 API Response (Page ${pageParam}):`, data);

      return {
        products: data.products,
        nextPage:
          data.pagination.page < data.pagination.totalPages
            ? pageParam + 1
            : null,
      };
    } catch (error) {
      //console.error("❌ Error fetching products:", error);
      return { products: [], nextPage: null };
    }
  };

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery({
      queryKey: ["products", query, clientIP],
      queryFn: fetchProducts,
      getNextPageParam: (lastPage) => {
        if (!lastPage?.pagination) {
          //console.error("🚨 Pagination is undefined in lastPage!");
          return undefined;
        }

        const { page, totalPages } = lastPage.pagination;
        //console.log(`📢 Current Page: ${page}, Total Pages: ${totalPages}`);

        // Ensure next page exists
        return page < totalPages ? page + 1 : undefined;
      },
      enabled: !!clientIP,
      staleTime: 1000 * 60 * 5,
    });

  // useEffect(() => {
  //   if (data) {
  //     const products = data.pages.flatMap((page) => page.products);

  //     //console.log("🔄 Merged Products List:", products);

  //     const fuse = new Fuse(products, {
  //       keys: ["title", "desc", "category", "subCategory", "color"],
  //       threshold: 0.1, // Lower threshold for stricter matching
  //       distance: 10, // Reduce distance to prioritize exact words
  //       shouldSort: true,
  //       findAllMatches: true,
  //       useExtendedSearch: true, // Enable advanced matching
  //       includeScore: true,
  //       isCaseSensitive: false,
  //     });

  //     const results = query
  //       ? fuse.search(query).map((res) => res.item)
  //       : products;

  //     setFilteredProducts(results);
  //   }
  // }, [query, data]);

  useEffect(() => {
    if (data) {
      const products = data.pages.flatMap((page) => page.products);
  
      // Normalize query for better mobile compatibility
      const normalizedQuery = query.trim().toLowerCase(); // Remove spaces & lowercase
      if (!normalizedQuery) return; // Prevent empty searches
  
      // Generate singular/plural variations of the query
      const singularQuery = normalizedQuery.replace(/s$/, "");
      const pluralQuery = normalizedQuery.endsWith("s") ? normalizedQuery : normalizedQuery + "s";
  
      const searchQueries = new Set([singularQuery, pluralQuery]); // Use Set to prevent duplicates
  
      const fuse = new Fuse(products, {
        keys: ["title", "desc", "category", "subCategory", "color"],
        threshold: 0.1,  
        distance: 100,   
        shouldSort: true,
        findAllMatches: true,
        includeScore: false,
        isCaseSensitive: false,
      });
  
      // Custom filter function for strict word matching
      const filteredResults = products.filter((product) => {
        return Object.values(product).some((field) => {
          if (typeof field === "string") {
            const words = field.toLowerCase().match(/\b\w+\b/g) || []; // Extract full words
            return words.some((word) => searchQueries.has(word));
          }
          return false;
        });
      });
  
      setFilteredProducts(filteredResults);
    }
  }, [query, data]);   
  

  useEffect(() => {
    if (!hasNextPage || isFetchingNextPage) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          //console.log("🟢 Fetching next page...");
          fetchNextPage();
        }
      },
      { threshold: 0.85 }
    );

    if (observerRef.current) observer.observe(observerRef.current);

    return () => {
      if (observerRef.current) observer.unobserve(observerRef.current);
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="min-h-screen pt-32 md:pt-44 pb-24 flex flex-col">
      <div className="px-4 md:p-4 pb-10">
        <h1 className="cursive-font text-[#b87253] text-2xl md:text-3xl font-semibold">
          Matching Products
        </h1>
      </div>
      <div className="flex-grow flex justify-center items-center">
        {isLoading ? (
          <Loader />
        ) : filteredProducts.length ? (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-24 lg:gap-32 mb-8 place-items-center">
            {filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        ) : (
          <p>No products found.</p>
        )}
      </div>
      <div ref={observerRef} className="h-10 w-full"></div>
    </div>
  );
};

export default SearchResult;
