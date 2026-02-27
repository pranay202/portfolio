import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useParams } from "react-router";
import { HiBars3BottomLeft } from "react-icons/hi2";
import { CgSpinnerTwoAlt } from "react-icons/cg";
import { RxCross2 } from "react-icons/rx";
import toast from "react-hot-toast";
import {
  getProductAdmin,
  updateProductAdmin,
} from "../../actions/productActions";
import { NotAdmin } from "../../components/Global/NotAdmin";
import { UnAuthorized } from "../../components/Global/UnAuthorized";
import { useNavigate } from "react-router-dom";
import EditProductCancelModal from "./EditProductCancelModal";
import { API_URL } from "../../config/api.config";

const genders = [
  { label: "Men", value: "men" },
  { label: "Women", value: "women" },
  { label: "Kids", value: "kids" },
];

const categories = [
  { label: "Rings", value: "rings", subcategories: ["Cocktail Rings", "Solitaire Rings", "Casual Rings", "Haath Phool"] },
  { label: "Earrings", value: "earrings", subcategories: ["Danglers", "Solitaire", "Studs"] },
  { label: "Bracelets", value: "bracelets", subcategories: [] },
  { label: "Bangles", value: "bangles", subcategories: [] },
  { label: "Necklace Sets", value: "necklace", subcategories: ["Wedding Sets", "Only Necklaces"] },
  { label: "Mangalsutras", value: "mangalsutras", subcategories: [] },
  { label: "Nose Pins", value: "nosePins", subcategories: [] },
  { label: "Head Jewelleries", value: "headJewelleries", subcategories: ["Maang Tika", "Head Bands"] },
  { label: "Pendant Sets", value: "pendantSets", subcategories: ["Only Pendants", "Pendants With Earrings"] },
  //{ label: "Wedding Sets", value: "weddingSets" },
  { label: "Pooja Accessories", value: "poojaAccessories" },
  { label: "Anklets", value: "anklets", subcategories: [] },
  { label: "Toe Rings", value: "toeRings", subcategories: [] },
  { label: "Home Decors", value: "homeDecors", subcategories: [] },
  { label: "Kids", value: "kid", subcategories: ["Chains with Pendants", "Earrings", "Bangles", "Nazariya"] },
];

// const fetchProductCodes = async () => {
//   try {
//     const API_URL = import.meta.env.VITE_API_URL;
//     const response = await fetch(
//       `${API_URL}/api/v2/product/products?limit=500`
//     );
//     const data = await response.json();
//     if (data.success) {
//       return data.products.map((product) => ({
//         id: product._id,
//         code: product.productCode,
//       }));
//     }
//     return [];
//   } catch (error) {
//     console.error("Error fetching product codes:", error);
//     return [];
//   }
// };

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

export const EditProduct = ({ toggleDrawer }) => {
  const navigate = useNavigate();
  const { loading, productAdmin } = useSelector((state) => state.product);
  const { isLogin, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const { productID } = useParams();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [productData, setProductData] = useState({
    title: "",
    desc: "",
    imgs: [],
    totalPrice: "",
    relatedProducts: [],
    productCode: "",
    category: "",
    subCategory: "",
    gender: "",
    stock: "",
    availableState: true,
    madeToOrder: false,
    popular: false,
    labor: "",
    packaging: "",
    sellingPrice: "",
    costPrice: "",
    countryTax: "",
    country: "",
    size: [],
    purity: [],
    weight: [],
    color: "",
  });

  //console.log(productData);

  const [productCodes, setProductCodes] = useState([]);
  const [selectedCodes, setSelectedCodes] = useState([]);
  const [removedImages, setRemovedImages] = useState([]);
  const [deleteImg1, setDeleteImg1] = useState(false);
  const [deleteImg2, setDeleteImg2] = useState(false);
  const [deleteImg3, setDeleteImg3] = useState(false);
  const [deleteImg4, setDeleteImg4] = useState(false);
  const [deleteImg5, setDeleteImg5] = useState(false);

  useEffect(() => {
    dispatch(getProductAdmin(productID));
  }, [dispatch, productID]);

  useEffect(() => {
    const loadProductCodes = async () => {
      const codes = await fetchProductCodes();
      setProductCodes(codes);
    };
    loadProductCodes();
  }, []);

  useEffect(() => {
    if (productAdmin) {
      const selectedCategory = categories.find(c => c.value === productAdmin.category);

      // Ensure productAdmin.subCategory exists before calling string methods
      const readableSubCategory =
        productAdmin.subCategory && selectedCategory?.subcategories
          ? selectedCategory.subcategories.find(
              (sub) => sub.replace(/\s+/g, "").toLowerCase() === productAdmin.subCategory.toLowerCase()
            ) || ""
          : "";
      setProductData({
        title: productAdmin.title,
        desc: productAdmin.desc,
        imgs: [productAdmin.img1, productAdmin.img2, productAdmin.img3, productAdmin.img4, productAdmin.img5].filter(Boolean),
        totalPrice: productAdmin.totalprice,
        category: productAdmin.category,
        subCategory: readableSubCategory,
        gender: productAdmin.gender,
        stock: productAdmin.stock.toString(),
        availableState: productAdmin.availableState,
        madeToOrder: productAdmin.madeToOrder,
        popular: productAdmin.popular,
        labor: productAdmin.labor.toString(),
        packaging: productAdmin.packaging.toString(),
        sellingPrice: productAdmin.sellingPrice,
        costPrice: productAdmin.costPrice,
        countryTax: productAdmin.countryTax,
        country: productAdmin.country || "",
        size: productAdmin.size || [],
        purity: productAdmin.purity || [],
        weight: productAdmin.weight || [],
        productCode: productAdmin.productCode || "",
        color: productAdmin.color || "",
        metalType: productAdmin.metalType,
        relatedProducts: productAdmin.relatedProducts || [],
      });
      setSelectedCodes(productAdmin.relatedProducts || []);
    }
  }, [productAdmin]);

  console.log(productAdmin);

  // useEffect(() => {
  //   // Dynamically update color when metalType changes
  //   if (productData.metalType === "Diamond") {
  //     setProductData((prevState) => ({
  //       ...prevState,
  //       color: prevState.color || "", // Allow user selection
  //     }));
  //   } else if (productData.metalType === "Silver925") {
  //     setProductData((prevState) => ({
  //       ...prevState,
  //       color: prevState.color || "", // Default color for Silver
  //     }));
  //   } else if (productData.metalType === "Gold") {
  //     setProductData((prevState) => ({
  //       ...prevState,
  //       color: "Gold", // Default color for Gold
  //     }));
  //   } else {
  //     setProductData((prevState) => ({
  //       ...prevState,
  //       color: "", // Reset if no valid metalType is selected
  //     }));
  //   }
  // }, [productData.metalType]);

  useEffect(() => {
    // Dynamically update color when metalType changes
    setProductData((prevState) => ({
      ...prevState,
      color: prevState.color || "", // Allow manual input for all types
    }));
  }, [productData.metalType]);

  //Related Product Codes Select and Remove Function
  const handleRpSelectChange = (code) => {
    if (!selectedCodes.includes(code)) {
      setSelectedCodes((prev) => [...prev, code]);
    }
  };

  const removeRpSelection = (code) => {
    setSelectedCodes((prev) => prev.filter((item) => item !== code));
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);

    // Ensure that files count is within the limit
    if (files.length < 1 || files.length > 5) {
      toast.error("Please select between 1 to 5 images.");
      return;
    }

    setProductData((prevState) => ({
      ...prevState,
      imgs: [...prevState.imgs, ...files].slice(0, 5), // Store file objects
    }));

    // const promises = files.map((file) => {
    //   return new Promise((resolve, reject) => {
    //     const reader = new FileReader();
    //     reader.onloadend = () => {
    //       resolve(reader.result); // resolve base64 data
    //     };
    //     reader.onerror = (error) => {
    //       console.error("Error reading file", error);
    //       reject(error);
    //     };
    //     reader.readAsDataURL(file);
    //   });
    // });

    // Promise.all(promises)
    //   .then((base64Array) => {
    //     // Make sure the number of images doesn't exceed 3
    //     if ([...productData.imgs, ...base64Array].length > 3) {
    //       toast.error("Please select between 1 to 3 images.");
    //       return;
    //     }

    //     // Update the state with the newly selected images
    //     setProductData((prevState) => ({
    //       ...prevState,
    //       imgs: [...prevState.imgs, ...base64Array],
    //     }));
    //   })
    //   .catch((error) => {
    //     console.error("Error processing files", error);
    //     toast.error("There was an error processing the images.");
    //   });
  };

  const removeImage = (indexToRemove) => {
    setProductData((prevState) => {
      const newImgs = [...prevState.imgs];
      const removedImg = newImgs.splice(indexToRemove, 1)[0]; // Remove image from array
  
      // Mark the correct image slot for deletion
      if (indexToRemove === 0) setDeleteImg1(true);
      if (indexToRemove === 1) setDeleteImg2(true);
      if (indexToRemove === 2) setDeleteImg3(true);
      if (indexToRemove === 3) setDeleteImg4(true);
      if (indexToRemove === 4) setDeleteImg5(true);
  
      return { ...prevState, imgs: newImgs };
    });
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
  
    setProductData((prevState) => {
      let updatedState = { ...prevState, [name]: type === "checkbox" ? checked : value };
  
      // If category changes, reset subCategory and update available subcategories
      if (name === "category") {
        const selectedCategory = categories.find((c) => c.value === value);
        updatedState.subCategory = selectedCategory?.subcategories.length ? selectedCategory.subcategories[0] : "";
      }
  
      return updatedState;
    });
  };  

  const predefinedValues = {
    size: ["Standard Fit", "Adjustable Fit"],
    weight: ["0.5kg", "1kg", "2kg", "5kg"],
  };

  const handleSelectChange = (field, value) => {
    setProductData((prevState) => {
      if (!prevState[field].includes(value)) {
        return {
          ...prevState,
          [field]: [...prevState[field], value],
        };
      }
      return prevState; // No duplicates
    });
  };

  const removeSelection = (field, valueToRemove) => {
    setProductData((prevState) => ({
      ...prevState,
      [field]: prevState[field].filter((value) => value !== valueToRemove),
    }));
  };

  const purityOptions = {
    Silver: ["999", "925"],
    Gold: ["14K", "18K", "21K", "22K", "24K"],
    Diamond: ["VVS1", "VVS2", "VS1", "VS2", "SI1", "SI2"],
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productData.category) {
      toast.error("Please select a category!");
      return;
    }
    if (!productData.gender) {
      toast.error("Please select a gender!");
      return;
    }
    if (productData.imgs.length === 0) {
      toast.error("Please select product images!");
      return;
    }

    // Convert subCategory before submitting
    const formattedSubCategory = productData.subCategory
    ? productData.subCategory
        .toLowerCase() // Convert entire string to lowercase
        .replace(/\s+(.)/g, (match, group1) => group1.toUpperCase()) // Capitalize after spaces
    : "";  

    const formData = new FormData();
    formData.append("title", productData.title);
    formData.append("desc", productData.desc);
    //formData.append("totalPrice", productData.totalPrice ? Number(productData.totalPrice) : 0);
    formData.append("sellingPrice", productData.sellingPrice ? Number(productData.sellingPrice) : 0);
    formData.append("costPrice", productData.costPrice ? Number(productData.costPrice) : 0);
    formData.append("labor", productData.labor ? Number(productData.labor) : 0);
    formData.append("packaging", productData.packaging ? Number(productData.packaging) : 0);
    formData.append("countryTax", productData.countryTax ? Number(productData.countryTax) : 0);
    formData.append("stock", productData.stock ? Number(productData.stock) : 0);
    //formData.append("totalPrice", productData.totalPrice);
    //formData.append("sellingPrice", productData.sellingPrice);
    formData.append("category", productData.category);
    formData.append("subCategory", formattedSubCategory);
    formData.append("gender", productData.gender);
    //formData.append("stock", productData.stock);
    formData.append("availableState", productData.availableState);
    formData.append("madeToOrder", productData.madeToOrder);
    formData.append("popular", productData.popular);
    //formData.append("labor", productData.labor);
    //formData.append("packaging", productData.packaging);
    //formData.append("countryTax", productData.countryTax);
    formData.append("country", productData.country);
    formData.append("productCode", productData.productCode);
    formData.append("metalType", productData.metalType);
    formData.append("color", productData.color);
    //formData.append("costPrice", productData.costPrice);
    //Send size, purity, and weight as JSON strings (for backend parsing)
    formData.append("size", JSON.stringify(productData.size));
    formData.append("purity", JSON.stringify(productData.purity));
    formData.append("weight", JSON.stringify(productData.weight));

    //ppend relatedProducts as an array
    selectedCodes.forEach((code) => formData.append("relatedProducts[]", code));

    // Append existing Cloudinary image URLs if images are not changed
    if (productData.imgs.length > 0) {
      productData.imgs.forEach((img, index) => {
        if (img instanceof File) {
          formData.append(`img${index + 1}`, img); // Send new image files
        } else {
          formData.append(`existingImg${index + 1}`, img); // Preserve existing URLs
        }
      });
    }

    //Send deletion flags to backend
  formData.append("deleteImg1", deleteImg1);
  formData.append("deleteImg2", deleteImg2);
  formData.append("deleteImg3", deleteImg3);
  formData.append("deleteImg4", deleteImg3);
  formData.append("deleteImg5", deleteImg3);

    try {
      await dispatch(updateProductAdmin(formData, productID));
      toast.success("Product updated successfully!");
      navigate("/admin/products");
    } catch (error) {
      console.error("Error updating product:", error);
      toast.error("Failed to update product.");
    }
  };

  return (
    <div className="min-h-screen bg-[#f9f7f5] flex flex-col items-center pt-36">
      {isLogin && user.isAdmin ? (
        <div className="max-w-4xl w-full p-6 bg-white rounded-lg shadow-lg mt-10 mb-10">
          <h2 className="heading-font text-4xl font-bold mb-4 text-center text-[#b87253]">
            Edit Product
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={productData.title}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Description
                </label>
                <textarea
                  name="desc"
                  value={productData.desc}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                ></textarea>
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Product Code
                </label>
                <input
                  type="text"
                  name="productCode"
                  value={productData.productCode}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div className="mb-4">
                <label
                  htmlFor="metalType"
                  className="heading-font block text-xl font-medium text-[#b87253]"
                >
                  Metal Type:
                </label>
                <select
                  id="metalType"
                  name="metalType"
                  value={productData.metalType}
                  onChange={handleChange}
                  required
                  className="w-full p-2 border rounded-md"
                >
                  <option value="">Select Metal Type</option>
                  <option value="Silver925">Silver925</option>
                  <option value="Gold">Gold</option>
                  <option value="Diamond">Diamond</option>
                </select>
              </div>
              <div className="mb-4">
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Color
                </label>
                <input
                  type="text"
                  name="color"
                  value={productData.color}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                  required
                />
              </div>
              {/* <div className="mb-4">
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Color
                </label>
                {productData.metalType === "Diamond" ? (
                  <select
                    name="color"
                    value={productData.color}
                    onChange={handleChange}
                    required
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Color</option>
                    <option value="d">D</option>
                    <option value="e">E</option>
                    <option value="f">F</option>
                    <option value="g">G</option>
                    <option value="h">H</option>
                    <option value="i">I</option>
                    <option value="j">J</option>
                  </select>
                ) : productData.metalType === "Silver" ? (
                  <select
                    name="color"
                    value={productData.color}
                    onChange={handleChange}
                    required
                    className="w-full p-2 border rounded-md"
                  >
                    <option value="">Select Color</option>
                    <option value="d">Antique Silver</option>
                    <option value="e">Silver</option>
                  </select>
                ) : productData.metalType === "Gold" ? (
                  <input
                    type="text"
                    name="color"
                    value={productData.color}
                    readOnly
                    className="w-full p-2 border rounded-md"
                  />
                ) : (
                  <input
                    type="text"
                    name="color"
                    value={productData.color}
                    onChange={handleChange}
                    className="w-full p-2 border rounded-md"
                  />
                )}
              </div> */}
              {/* <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Total Price
                </label>
                <input
                  type="number"
                  name="totalPrice"
                  value={productData.totalPrice}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div> */}
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Cost Price
                </label>
                <input
                  type="number"
                  name="costPrice"
                  value={productData.costPrice}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Selling Price
                </label>
                <input
                  type="number"
                  name="sellingPrice"
                  value={productData.sellingPrice}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Country Tax
                </label>
                <input
                  type="number"
                  name="countryTax"
                  value={productData.countryTax}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                  min="0"
                />
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Country
                </label>
                <input
                  type="text"
                  name="country"
                  value={productData.country}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Gender
                </label>
                <select
                  name="gender"
                  value={productData.gender}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="">Select Gender</option>
                  {genders.map((g) => (
                    <option key={g.value} value={g.value}>
                      {g.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Category
                </label>
                <select
                  name="category"
                  value={productData.category}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="">Select Category</option>
                  {categories.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
  <label className="heading-font block text-xl font-medium text-[#b87253]">
    Sub Category
  </label>
  <select
    name="subCategory"
    value={productData.subCategory}
    onChange={handleChange}
    className="w-full p-2 border rounded-md"
    disabled={!categories.find((c) => c.value === productData.category)?.subcategories.length}
  >
    <option value="">Select Subcategory</option>
    {categories
      .find((c) => c.value === productData.category)
      ?.subcategories.map((sub) => (
        <option key={sub} value={sub}>
          {sub}
        </option>
      ))}
  </select>
</div>


              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Stock
                </label>
                <input
                  type="number"
                  name="stock"
                  value={productData.stock}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Labor Cost
                </label>
                <input
                  type="number"
                  name="labor"
                  value={productData.labor}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div>
                <label className="heading-font block text-xl font-medium text-[#b87253]">
                  Packaging Cost
                </label>
                <input
                  type="number"
                  name="packaging"
                  value={productData.packaging}
                  onChange={handleChange}
                  className="w-full p-2 border rounded-md"
                />
              </div>
              <div className="mb-6">
                <label
                  htmlFor="size"
                  className="heading-font block text-xl font-medium text-[#b87253]"
                >
                  Size:
                </label>
                <select
                  id="size"
                  className="w-full p-2 border rounded-md"
                  onChange={(e) => handleSelectChange("size", e.target.value)}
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
                  className="heading-font block text-xl font-medium text-[#b87253]"
                >
                  Purity:
                </label>
                <select
                  id="purity"
                  className="w-full p-2 border rounded-md"
                  onChange={(e) => handleSelectChange("purity", e.target.value)}
                  value=""
                  disabled={!productData.metalType} // Disable if no Metal Type is selected
                >
                  <option value="" disabled>
                    {productData.metalType
                      ? "Select purity"
                      : "Select Metal Type first"}
                  </option>
                  {productData.metalType &&
                    purityOptions[productData.metalType]?.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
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
                  className="heading-font block text-xl font-medium text-[#b87253]"
                >
                  Weight:
                </label>
                <input
                  id="weight"
                  type="text"
                  className="w-full p-2 border rounded-md"
                  placeholder="Enter weights separated by commas (e.g., 0.5kg, 1kg, 2kg)"
                  value={productData.weight.join(", ")} // Display the values as comma-separated
                  onChange={(e) =>
                    setProductData((prevState) => ({
                      ...prevState,
                      weight: e.target.value.split(",").map((w) => w.trim()), // Convert to array
                    }))
                  }
                />
                {/* <div className="mt-2 flex flex-wrap gap-2">
    {productData.weight.map((item) => (
      <div
        key={item}
        className="flex items-center px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full"
      >
        {item}
        <button
          className="ml-2 text-red-500 hover:text-red-700"
          onClick={() =>
            setProductData((prevState) => ({
              ...prevState,
              weight: prevState.weight.filter((w) => w !== item),
            }))
          }
        >
          ✕
        </button>
      </div>
    ))}
  </div> */}
              </div>

              <div className="mb-4 flex flex-wrap gap-3">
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
                        src={img instanceof File ? URL.createObjectURL(img) : img} // Show preview for new images, use URL for existing images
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
              <div className="mb-6">
                <label
                  htmlFor="relatedProducts"
                  className="block text-lg font-medium text-gray-700"
                >
                  Related Products
                </label>
                <select
                  id="relatedProducts"
                  className="border py-2 px-3 w-full border-gray-400 focus:outline-none focus:border-black mt-1"
                  onChange={(e) => handleRpSelectChange(e.target.value)}
                  value=""
                >
                  <option value="" disabled>
                    Select related product code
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

              <div className="flex flex-col">
                <div className="mb-4">
                  <label htmlFor="availableState" className="flex items-center">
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
                  <label htmlFor="madeToOrder" className="flex items-center">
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
              </div>
            </div>

            <div className="flex justify-center mt-6">
              {loading ? (
                <button
                  disabled
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-md"
                >
                  <CgSpinnerTwoAlt className="animate-spin" size={24} />
                </button>
              ) : (
                <div className="flex justify-center items-center gap-4">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(true)}
                    className="bg-transparent text-black border border-[#b87253] px-6 py-2 rounded-md"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-[#EAE3D4] text-[#232222] font-semibold px-6 py-2 rounded-md hover:bg-[#b87253] hover:text-white transition"
                  >
                    Update Product
                  </button>
                  {/* Confirm Modal */}
                  <EditProductCancelModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onConfirm={() => navigate(-1)}
                  />
                </div>
              )}
            </div>
          </form>
        </div>
      ) : isLogin ? (
        <NotAdmin />
      ) : (
        <UnAuthorized />
      )}
    </div>
  );
};
