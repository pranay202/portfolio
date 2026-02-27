import { HiBars3BottomLeft } from "react-icons/hi2";
import { useRef, useState, useEffect } from "react";
import toast from "react-hot-toast";
import { RxCross2 } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { CgSpinnerTwoAlt } from "react-icons/cg";
import { addProduct } from "../../actions/productActions";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { NotAdmin } from "../../components/Global/NotAdmin";
import { getProductsAdmin } from "../../actions/productActions";
import { API_URL } from "../../config/api.config";

//const API_URL = import.meta.env.VITE_API_URL;

const genders = [
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Kids", value: "kids" },
];

const categories = [
  {
    label: "Rings",
    value: "rings",
    subcategories: [
      "Cocktail Rings",
      "Solitaire Rings",
      "Casual Rings",
      "Haath Phool",
    ],
  },
  {
    label: "Earrings",
    value: "earrings",
    subcategories: ["Danglers", "Solitaire", "Studs"],
  },
  { label: "Bracelets", value: "bracelets", subcategories: [] },
  { label: "Bangles", value: "bangles", subcategories: [] },
  {
    label: "Necklace Sets",
    value: "necklace",
    subcategories: ["Wedding Sets", "Only Necklaces"],
  },
  { label: "Mangalsutras", value: "mangalsutras", subcategories: [] },
  { label: "Nose Pins", value: "nosePins", subcategories: [] },
  {
    label: "Head Jewelleries",
    value: "headJewelleries",
    subcategories: ["Maang Tika", "Head Bands"],
  },
  {
    label: "Pendant Sets",
    value: "pendantSets",
    subcategories: ["Only Pendants", "Pendants With Earrings"],
  },
  //{ label: "Wedding Sets", value: "weddingSets" },
  { label: "Pooja Accessories", value: "poojaAccessories" },
  { label: "Anklets", value: "anklets", subcategories: [] },
  { label: "Brouche", value: "brouche", subcategories: [] },
  { label: "Toe Rings", value: "toeRings", subcategories: [] },
  { label: "Home Decors", value: "homeDecors", subcategories: [] },
  {
    label: "Kids",
    value: "kid",
    subcategories: ["Chains with Pendants", "Earrings", "Bangles", "Nazariya"],
  },
];

// Function to fetch product codes
// const fetchProductCodes = async () => {
//   try {
//     const API_URL = import.meta.env.VITE_API_URL; // Replace with your actual API key
//     const query = new URLSearchParams({ limit: 500 }); // Example query parameters, modify as needed
//     const response = await fetch(
//       `${API_URL}/api/v2/product/products?${query.toString()}`
//     );
//     const data = await response.json();
//     if (data.success) {
//       console.log("Fetched Products:", data.products); // Debugging log
//       return data.products.map((product) => ({
//         id: product._id, // Use _id for key
//         code: product.productCode,
//       }));
//     } else {
//       console.error("Failed to fetch products:", data.message);
//       return [];
//     }
//   } catch (error) {
//     console.error("Error fetching products:", error);
//     return [];
//   }
// };

// Function to fetch product codes dynamically
const fetchProductCodes = async () => {
  try {
    // const API_URL = import.meta.env.VITE_API_URL; // Secure API key
    let page = 1;
    let limit = 10; // Adjust limit based on API capability
    let allProducts = [];
    let totalPages = 1; // Placeholder for pagination control

    do {
      const query = new URLSearchParams({ page, limit });
      const response = await fetch(
        `${API_URL}/api/v2/product/products?${query.toString()}`
      );

      const data = await response.json();
      if (data.success) {
        allProducts = [...allProducts, ...data.products];
        totalPages = Math.ceil(data.pagination.total / limit); // Calculate total pages from response
      } else {
        console.error("Failed to fetch products:", data.message);
        return [];
      }

      page++; // Move to the next page
    } while (page <= totalPages);

    console.log("Fetched Products:", allProducts.length);

    return allProducts.map((product) => ({
      id: product._id,
      code: product.productCode,
    }));
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

export const AddProduct = ({ toggleDrawer }) => {
  const { products, loading, error } = useSelector((state) => state.product);
  const { isLogin, user } = useSelector((state) => state.user);

  const dispatch = useDispatch();
  const formRef = useRef();

  //Related Products State
  const [productCodes, setProductCodes] = useState([]); // State for all product codes
  const [selectedCodes, setSelectedCodes] = useState([]); // State for selected product codes

  const [productData, setProductData] = useState({
    title: "",
    desc: "",
    imgs: [],
    totalPrice: "",
    sellingPrice: "0",
    category: "",
    subCategory: "",
    gender: "",
    stock: "",
    availableState: true,
    madeToOrder: false,
    popular: false,
    labor: "0",
    packaging: "0",
    countryTax: "0",
    country: "",
    active: "active",
    size: [],
    purity: [],
    weight: [],
    productCode: "",
    metalType: "",
    color: "",
    costPrice: "0",
  });

  const purityOptions = {
    Silver925: ["925", "999"],
    Gold: ["14K", "18K", "21K", "22K", "24K"],
    Diamond: ["VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2"],
  };

  // Function to handle file input change
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    if (files.length < 1 || files.length > 5) {
      toast.error("Please select between 1 to 5 images.");
      return;
    }

    setProductData((prevState) => ({
      ...prevState,
      imgs: [...prevState.imgs, ...files].slice(0, 5), // Store file objects directly to send to the backend
    }));

    // const convertToBase64 = (file) => {
    //   return new Promise((resolve, reject) => {
    //     const reader = new FileReader();
    //     reader.readAsDataURL(file);
    //     reader.onload = () => resolve(reader.result);
    //     reader.onerror = (error) => reject(error);
    //   });
    // };

    // Promise.all(files.map(convertToBase64))
    //   .then((base64Array) => {
    //     if ([...productData.imgs, ...base64Array].length > 3) {
    //       toast.error("Please select between 1 to 3 images.");
    //       return;
    //     }
    //     setProductData((prevState) => ({
    //       ...prevState,
    //       imgs: [...prevState.imgs, ...base64Array],
    //     }));
    //   })
    //   .catch((error) => {
    //     console.error("Error converting files:", error);
    //     toast.error("Error converting files to base64.");
    //   });
  };

  // Fetch product codes when the component mounts
  useEffect(() => {
    const loadProductCodes = async () => {
      const codes = await fetchProductCodes();
      setProductCodes(codes);
    };

    loadProductCodes();
  }, []);

  // Handle dropdown selection
  const handleRpSelectChange = (code) => {
    if (!selectedCodes.includes(code)) {
      setSelectedCodes((prev) => [...prev, code]);
    }
  };

  // Remove selected code
  const removeRpSelection = (code) => {
    setSelectedCodes((prev) => prev.filter((item) => item !== code));
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setProductData((prevState) => {
      const newState = {
        ...prevState,
        [name]: type === "checkbox" ? checked : value,
      };

      // Reset subcategory when category changes
      if (name === "category") {
        newState.subCategory = "";
      }

      // Reset purity and color dynamically based on metalType
      if (name === "metalType") {
        newState.purity = []; // Reset purity when metalType changes
        newState.color = "";
      }

      return newState;
    });
  };

  const predefinedValues = {
    size: ["Standard Fit", "Adjustable Fit"],
    weight: ["0.5g", "1g", "2g", "5g"],
  };

  const handleSelectChange = (field, value) => {
    setProductData((prevState) => {
      if (!prevState[field].includes(value)) {
        return {
          ...prevState,
          [field]: [...prevState[field], value],
        };
      }
      return prevState;
    });
  };

  const removeSelection = (field, valueToRemove) => {
    setProductData((prevState) => ({
      ...prevState,
      [field]: prevState[field].filter((value) => value !== valueToRemove),
    }));
  };

  const removeImage = (indexToRemove) => {
    setProductData((prevState) => ({
      ...prevState,
      imgs: prevState.imgs.filter((_, index) => index !== indexToRemove),
    }));
  };

  const formatSubCategory = (subCategory) => {
    return subCategory
      .toLowerCase() // Convert to lowercase
      .replace(/\s(.)/g, (match) => match.toUpperCase()) // Capitalize first letter of each word after space
      .replace(/\s/g, ""); // Remove spaces
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!productData.category) {
      toast.error("Please select category!");
      return;
    }
    const selectedCategory = categories.find(
      (cat) => cat.value === productData.category
    );

    if (
      selectedCategory?.subcategories.length > 0 &&
      !productData.subCategory
    ) {
      toast.error("Please select a subcategory!");
      return;
    }
    if (!productData.gender) {
      toast.error("Please select gender!");
      return;
    }
    if (productData.imgs.length === 0) {
      toast.error("Please select product images!");
      return;
    }

    const formData = new FormData();
    formData.append("title", productData.title);
    formData.append("desc", productData.desc);
    formData.append("totalPrice", productData.totalPrice);
    formData.append("sellingPrice", productData.sellingPrice);
    formData.append("category", productData.category);
    const formattedSubCategory = productData.subCategory
      ? formatSubCategory(productData.subCategory)
      : "";
    formData.append("subCategory", formattedSubCategory);
    formData.append("gender", productData.gender);
    formData.append("stock", productData.stock);
    formData.append("availableState", productData.availableState);
    formData.append("madeToOrder", productData.madeToOrder);
    formData.append("popular", productData.popular);
    formData.append("labor", productData.labor);
    formData.append("packaging", productData.packaging);
    formData.append("countryTax", productData.countryTax);
    formData.append("country", productData.country);
    formData.append("active", productData.active);
    formData.append("productCode", productData.productCode);
    formData.append("metalType", productData.metalType);
    formData.append("color", productData.color);
    formData.append("costPrice", productData.costPrice);

    // Append arrays as JSON strings
    formData.append("size", JSON.stringify(productData.size));
    formData.append("purity", JSON.stringify(productData.purity));
    formData.append("weight", JSON.stringify(productData.weight));
    selectedCodes.forEach((code) => {
      formData.append("relatedProducts[]", code);
    });

    // Append image files
    productData.imgs.forEach((file, index) => {
      formData.append(`img${index + 1}`, file);
    });

    // Log all formData values before sending
    for (let pair of formData.entries()) {
      console.log(pair[0] + ": " + pair[1]); // Debugging
    }

    // Dispatch the action to add the product
    dispatch(addProduct(formData, setProductData, formRef));
  };

  return (
    <>
      <div
        id="drawer-container"
        className="min-h-screen relative z-0 md:pt-40 pt-24 bg-[#d8c7c018]"
      >
        {isLogin ? (
          user.isAdmin ? (
            <>
              <button className="pl-1 pt-3 fixed">
                <HiBars3BottomLeft onClick={toggleDrawer(true)} size={35} />
              </button>

              <div className="px-4 md:px-12 pt-5 pb-12 flex flex-col items-center">
                <div className="md:w-2/4">
                  <h2 className="dashboard-heading-font text-3xl font-bold mb-4 text-center">
                    Add Product
                  </h2>
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="max-w-lg mx-auto"
                  >
                    <div className="mb-4">
                      <label
                        htmlFor="productCode"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Product Code:
                      </label>
                      <input
                        type="productCode"
                        id="productCode"
                        name="productCode"
                        value={productData.productCode}
                        onChange={handleChange}
                        required
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>
                    {productCodes.length > 1 && (
                      <div className="container mx-auto max-w-lg">
                        <div className="mb-6">
                          <label
                            htmlFor="productCode"
                            className="heading-font block text-lg font-medium text-gray-700"
                          >
                            Related Product Code
                          </label>
                          <select
                            id="productCode"
                            className="border py-2 px-3 w-full border-gray-400 focus:outline-none focus:border-black mt-1"
                            onChange={(e) =>
                              handleRpSelectChange(e.target.value)
                            }
                            value=""
                          >
                            <option value="" disabled>
                              Select product code
                            </option>
                            {productCodes.map((product) => (
                              <option key={product.id} value={product.code}>
                                {product.code}
                              </option>
                            ))}
                          </select>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {selectedCodes.map((code) => (
                              <div
                                key={code}
                                className="flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full"
                              >
                                {code}
                                <button
                                  className="ml-2 text-red-500 hover:text-red-700"
                                  onClick={() => removeRpSelection(code)}
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mb-4">
                      <label
                        htmlFor="title"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Title:
                      </label>
                      <input
                        type="text"
                        id="title"
                        name="title"
                        value={productData.title}
                        onChange={handleChange}
                        maxLength={30}
                        required
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="desc"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Description:
                      </label>
                      <textarea
                        id="desc"
                        name="desc"
                        value={productData.desc}
                        onChange={handleChange}
                        required
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      ></textarea>
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="metalType"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Metal Type:
                      </label>
                      <select
                        id="metalType"
                        name="metalType"
                        value={productData.metalType}
                        onChange={handleChange}
                        required
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      >
                        <option value="">Select Metal Type</option>
                        <option value="Silver925">Silver925</option>
                        <option value="Gold">Gold</option>
                        <option value="Diamond">Diamond</option>
                      </select>
                    </div>

                    <div className="mb-4 flex flex-col">
                      <label
                        htmlFor="img"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Images:
                      </label>

                      <label
                        htmlFor="img"
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1 cursor-pointer bg-white"
                      >
                        <span className="bg-gray-100 px-3 py-1 text-">
                          {productData.imgs.length > 0
                            ? productData.imgs.length === 1
                              ? `${productData.imgs.length} Image Selected`
                              : `${productData.imgs.length} Images Selected`
                            : "Select images"}
                        </span>
                      </label>

                      <input
                        type="file"
                        id="img"
                        accept="image/*"
                        name="file"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                      />

                      <div className="flex items-center gap-3">
                        {productData.imgs.map((img, index) => (
                          <div key={index} className="relative">
                            <img
                              src={URL.createObjectURL(img)} // Temporary preview
                              alt={`Uploaded ${index + 1}`}
                              className="mt-2 h-20 w-20 object-contain"
                            />
                            <button
                              type="button"
                              className="absolute top-1 -right-1 bg-red-500 text-white rounded-full p-1"
                              onClick={() => removeImage(index)}
                            >
                              <RxCross2 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="color"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Color:
                      </label>
                      <input
                        type="text"
                        id="color"
                        name="color"
                        value={productData.color}
                        onChange={handleChange}
                        required
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="totalPrice"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Total Price:
                      </label>
                      <input
                        type="number"
                        id="totalPrice"
                        name="totalPrice"
                        value={productData.totalPrice}
                        onChange={(e) => {
                          const inputValue = e.target.value;

                          // Allow floating-point and 0 values
                          const value =
                            inputValue === "" ? "" : parseFloat(inputValue);

                          handleChange({
                            target: { name: "totalPrice", value },
                          });
                        }}
                        onBlur={(e) => {
                          // Ensure empty value remains unchanged on blur
                          if (e.target.value === "") {
                            handleChange({
                              target: { name: "totalPrice", value: "" },
                            });
                          }
                        }}
                        required
                        step="any" // Allow floating-point values
                        min="0" // Allow 0 and above
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="totalPrice"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Cost Price:
                      </label>
                      <input
                        type="number"
                        id="costPrice"
                        name="costPrice"
                        value={productData.costPrice}
                        onChange={(e) => {
                          const inputValue = e.target.value;

                          // Allow floating-point and 0 values
                          const value =
                            inputValue === "" ? "" : parseFloat(inputValue);

                          handleChange({
                            target: { name: "costPrice", value },
                          });
                        }}
                        onBlur={(e) => {
                          // Ensure empty value remains unchanged on blur
                          if (e.target.value === "") {
                            handleChange({
                              target: { name: "costPrice", value: "" },
                            });
                          }
                        }}
                        required
                        step="any" // Allow floating-point values
                        min="0" // Allow 0 and above
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>

                    {/* <div className="mb-4">
                      <label
                        htmlFor="costPrice"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Cost Price:
                      </label>
                      <input
                        type="number"
                        id="costPrice"
                        name="costPrice"
                        value={productData.costPrice}
                        onChange={(e) => {
                          const inputValue = e.target.value;

                          // If the input is empty, keep it empty; otherwise, set to at least 1
                          const value =
                            inputValue === ""
                              ? ""
                              : Math.max(0.0, parseFloat(inputValue));

                          handleChange({
                            target: { name: "costPrice", value },
                          });
                        }}
                        onBlur={(e) => {
                          // On blur, if the input is empty, keep it empty
                          if (e.target.value === "") {
                            handleChange({
                              target: { name: "costPrice", value: "" },
                            }); // Keep it empty
                          }
                        }}
                        required
                        step="any"
                        min="0" // Minimum value for HTML validation
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div> */}

                    <div className="mb-4">
                      <label
                        htmlFor="sellingPrice"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Selling Price:
                      </label>
                      <input
                        type="number"
                        id="sellingPrice"
                        name="sellingPrice"
                        value={productData.sellingPrice}
                        onChange={(e) => {
                          const inputValue = e.target.value;

                          // If the input is empty, keep it empty; otherwise, set to at least 1
                          const value =
                            inputValue === ""
                              ? ""
                              : Math.max(0.0, parseFloat(inputValue));

                          handleChange({
                            target: { name: "sellingPrice", value },
                          });
                        }}
                        onBlur={(e) => {
                          // On blur, if the input is empty, keep it empty
                          if (e.target.value === "") {
                            handleChange({
                              target: { name: "sellingPrice", value: "" },
                            }); // Keep it empty
                          }
                        }}
                        required
                        step="any"
                        min="0"
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="category"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Category:
                      </label>
                      <select
                        id="category"
                        name="category"
                        value={productData.category}
                        onChange={handleChange}
                        required
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      >
                        <option value="">Select a category</option>
                        {categories.map((cat) => (
                          <option key={cat.value} value={cat.value}>
                            {cat.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Show subcategory dropdown only if the selected category has subcategories */}
                    {categories.find(
                      (cat) => cat.value === productData.category
                    )?.subcategories.length > 0 && (
                      <div className="mb-4">
                        <label
                          htmlFor="subCategory"
                          className="heading-font text-lg font-medium text-gray-700"
                        >
                          Subcategory:
                        </label>
                        <select
                          id="subCategory"
                          name="subCategory"
                          value={productData.subCategory}
                          onChange={handleChange}
                          required
                          className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                        >
                          <option value="">Select a subcategory</option>
                          {categories
                            .find((cat) => cat.value === productData.category)
                            ?.subcategories.map((sub) => (
                              <option key={sub} value={sub}>
                                {sub}
                              </option>
                            ))}
                        </select>
                      </div>
                    )}

                    <div className="mb-4">
                      <label
                        htmlFor="gender"
                        className="text-lg font-medium text-gray-700"
                      >
                        Gender:
                      </label>
                      <select
                        id="gender"
                        name="gender"
                        value={productData.gender}
                        onChange={handleChange}
                        required
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      >
                        <option value="">Select a gender</option>
                        {genders.map((gen) => (
                          <option key={gen.value} value={gen.value}>
                            {gen.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="stock"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Stock:
                      </label>
                      <input
                        type="number"
                        id="stock"
                        name="stock"
                        value={productData.stock}
                        onChange={(e) => {
                          const inputValue = e.target.value;

                          // If the input is empty, keep it empty; otherwise, set to at least 1
                          const value =
                            inputValue === ""
                              ? ""
                              : Math.max(0, parseInt(inputValue));

                          handleChange({ target: { name: "stock", value } });
                        }}
                        onBlur={(e) => {
                          // On blur, if the input is empty, keep it empty
                          if (e.target.value === "") {
                            handleChange({
                              target: { name: "stock", value: "" },
                            }); // Keep it empty
                          }
                        }}
                        required
                        min="0" // Minimum value for HTML validation
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="availableState"
                        className="flex items-center"
                      >
                        <input
                          type="checkbox"
                          id="availableState"
                          name="availableState"
                          checked={productData.availableState}
                          onChange={handleChange}
                          className="mr-2 cursive-font"
                        />
                        Available
                      </label>
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="madeToOrder"
                        className="flex items-center"
                      >
                        <input
                          type="checkbox"
                          id="madeToOrder"
                          name="madeToOrder"
                          checked={productData.madeToOrder}
                          onChange={handleChange}
                          className="mr-2 cursive-font"
                        />
                        Made to Order
                      </label>
                    </div>
                    <div className="mb-4">
                      <label htmlFor="popular" className="flex items-center">
                        <input
                          type="checkbox"
                          id="popular"
                          name="popular"
                          checked={productData.popular}
                          onChange={handleChange}
                          className="mr-2 cursive-font"
                        />
                        Popular
                      </label>
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="labor"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Labor Cost:
                      </label>
                      <input
                        type="number"
                        id="labor"
                        name="labor"
                        value={productData.labor}
                        onChange={(e) => {
                          const inputValue = e.target.value;

                          // Allow only non-negative values, 0 or greater
                          const value =
                            inputValue === ""
                              ? ""
                              : Math.max(0, parseInt(inputValue));

                          // Update the state with the valid value
                          handleChange({ target: { name: "labor", value } });
                        }}
                        onBlur={(e) => {
                          // On blur, if the input is empty, keep it empty
                          if (e.target.value === "") {
                            handleChange({
                              target: { name: "labor", value: "" },
                            });
                          }
                        }}
                        min="0" // Minimum value for HTML validation
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="packaging"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Packaging Cost:
                      </label>
                      <input
                        type="number"
                        id="packaging"
                        name="packaging"
                        value={productData.packaging}
                        onChange={(e) => {
                          const inputValue = e.target.value;

                          // Allow only non-negative values, 0 or greater
                          const value =
                            inputValue === ""
                              ? ""
                              : Math.max(0, parseInt(inputValue));

                          handleChange({
                            target: { name: "packaging", value },
                          });
                        }}
                        onBlur={(e) => {
                          // On blur, if the input is empty, keep it empty
                          if (e.target.value === "") {
                            handleChange({
                              target: { name: "packaging", value: "" },
                            });
                          }
                        }}
                        min="0"
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>

                    <div className="mb-4">
                      <label
                        htmlFor="countryTax"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Country Tax:
                      </label>
                      <input
                        type="number"
                        id="countryTax"
                        name="countryTax"
                        value={productData.countryTax}
                        onChange={(e) => {
                          const inputValue = e.target.value;

                          // Allow only non-negative values, 0 or greater
                          const value =
                            inputValue === ""
                              ? ""
                              : Math.max(0, parseInt(inputValue));

                          handleChange({
                            target: { name: "countryTax", value },
                          });
                        }}
                        onBlur={(e) => {
                          // On blur, if the input is empty, keep it empty
                          if (e.target.value === "") {
                            handleChange({
                              target: { name: "countryTax", value: "" },
                            });
                          }
                        }}
                        min="0"
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>
                    <div className="mb-4">
                      <label
                        htmlFor="country"
                        className="heading-font text-lg font-medium text-gray-700"
                      >
                        Country:
                      </label>
                      <input
                        type="text"
                        id="country"
                        name="country"
                        value={productData.country}
                        onChange={handleChange}
                        className="border py-2 w-full border-gray-400 px-2 focus:outline-none focus:border-black mt-1"
                      />
                    </div>
                    <div className="mb-6">
                      <label
                        htmlFor="size"
                        className="block text-lg font-medium text-gray-700"
                      >
                        Size:
                      </label>
                      <select
                        id="size"
                        className="border py-2 px-3 w-full border-gray-400 focus:outline-none focus:border-black mt-1"
                        onChange={(e) =>
                          handleSelectChange("size", e.target.value)
                        }
                        value=""
                      >
                        <option value="" disabled>
                          Select size
                        </option>
                        {predefinedValues.size.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {productData.size.map((item) => (
                          <div
                            key={item}
                            className="flex items-center px-3 py-1 bg-blue-100 text-blue-700 rounded-full"
                          >
                            {item}
                            <button
                              className="ml-2 text-red-500 hover:text-red-700"
                              onClick={() => removeSelection("size", item)}
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <label
                        htmlFor="purity"
                        className="block text-lg font-medium text-gray-700"
                      >
                        Purity:
                      </label>
                      <select
                        id="purity"
                        className="border py-2 px-3 w-full border-gray-400 focus:outline-none focus:border-black mt-1"
                        onChange={(e) =>
                          handleSelectChange("purity", e.target.value)
                        }
                        value=""
                        disabled={!productData.metalType} // Disable if no Metal Type is selected
                      >
                        <option value="" disabled>
                          {productData.metalType
                            ? "Select purity"
                            : "Select Metal Type first"}
                        </option>
                        {productData.metalType &&
                          purityOptions[productData.metalType]?.map(
                            (option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            )
                          )}
                      </select>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {productData.purity.map((item) => (
                          <div
                            key={item}
                            className="flex items-center px-3 py-1 bg-green-100 text-green-700 rounded-full"
                          >
                            {item}
                            <button
                              className="ml-2 text-red-500 hover:text-red-700"
                              onClick={() => removeSelection("purity", item)}
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <label
                        htmlFor="weight"
                        className="block text-lg font-medium text-gray-700"
                      >
                        Weight:
                        <span className="text-red-500">*</span>{" "}
                        {/* Indicate required */}
                      </label>
                      <input
                        type="text"
                        id="weight"
                        className="border py-2 px-3 w-full border-gray-400 focus:outline-none focus:border-black mt-1"
                        placeholder="Enter weights separated by commas (e.g., 0.5, 1.2, 3)"
                        onChange={(e) => {
                          const values = e.target.value
                            .split(",") // Split by comma
                            .map((v) => v.trim()) // Trim spaces
                            .filter((v) => v !== ""); // Remove empty values
                          setProductData((prevState) => ({
                            ...prevState,
                            weight: values,
                          }));
                        }}
                        required // HTML5 validation to ensure input is not empty
                        onBlur={(e) => {
                          if (productData.weight.length === 0) {
                            toast.error("Weight is required."); // Display an error message
                          }
                        }}
                      />
                      {/* <div className="mt-2 flex flex-wrap gap-2">
                        {productData.weight.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full"
                          >
                            {item}
                            <button
                              className="ml-2 text-red-500 hover:text-red-700"
                              onClick={() => removeSelection("weight", item)}
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div> */}
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="bg-[#EAE3D4] text-[#232222] heading-font py-2 px-4 rounded mt-4 hover:bg-[#b87253] hover:text-white transition"
                    >
                      {loading ? (
                        <CgSpinnerTwoAlt size={20} className="animate-spin" />
                      ) : (
                        "Add Product"
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </>
          ) : (
            <NotAdmin />
          )
        ) : (
          <UnAuthorized />
        )}
      </div>
    </>
  );
};
// ds
