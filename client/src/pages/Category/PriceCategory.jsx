import { useParams } from "react-router-dom";
import React, { useContext, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "../../actions/productActions.js";
import { ProductCard } from "../Shop/ProductCard.jsx";
import { Loader } from "../../components/Global/Loader.jsx";
import { ClientIPContext } from "../../context/ClientIPContext.jsx";

const PriceCategory = () => {
  const dispatch = useDispatch();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [preloading, setPreLoading] = useState(true);
  const { products, loading, error } = useSelector((state) => state.product);
  const { price } = useParams();
  const clientIP = useContext(ClientIPContext);

  useEffect(() => {
    // Fetch products when the component mounts
    const query = new URLSearchParams({
      page: 1,
      limit: 100,
    });
    dispatch(getAllProducts(query.toString(), clientIP));
  }, [dispatch]);

  useEffect(() => {
    if (!loading && products.length > 0) {
      setPreLoading(false); // Stop preloading once products are fetched
    }
  }, [loading, products]);

  useEffect(() => {
    console.log("Products fetched:", products); // Check products state
    console.log("Price parameter from URL:", price); // Check URL parameter
  
    if (products.length > 0 && price) {
      // Parse price range from the URL
      const match = price.match(/(\d+)-(\d+)/); // Match two numbers
      if (match) {
        const minPrice = parseInt(match[1], 10);
        const maxPrice = parseInt(match[2], 10);
  
        console.log("Price range extracted:", minPrice, maxPrice);
  
        // Filter products within the price range
        const filtered = products.filter((product) => {
          const productPrice = parseFloat(product.sellingPrice);
          console.log(
            `Checking product: ${product.title}, Price: ${productPrice}, Min: ${minPrice}, Max: ${maxPrice}`
          );
  
          return productPrice >= minPrice && productPrice <= maxPrice;
        });
  
        console.log("Filtered Products:", filtered);
        setFilteredProducts(filtered);
      } else {
        console.log("Invalid price range format in URL.");
        setFilteredProducts(products); // Default: show all products
      }
    }
  }, [products, price]); // Ensure dependencies are correctly set
  

  if (preloading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <Loader />
      </div>
    );
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    <div className="h-full flex flex-col justify-start">
      <div className="w-full text-left mt-8 px-4 xl:px-14">
        <h2 className="heading-font text-[#b87253] text-2xl lg:text-3xl font-bold mb-4">
          Products in Price Range: {price}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 place-items-center mt-10 md:px-8 max-w-7xl 2xl:mx-auto 2xl:gap-28">
          {filteredProducts.length === 0 ? (
            <div className="text-center text-gray-500 text-xl col-span-full">
              No Products Found in this Price Range.
            </div>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default PriceCategory;
