import Product from '../models/productModel.js';
import validator from "validator";
import xss from "xss";

import cloudinary from '../utils/cloudinary.js';

export const createProductAdmin = async (req, res, next) => {
  try {
    const { 
      title, desc, totalPrice, sellingPrice, relatedProducts, category, subCategory ,size, weight, purity, gender, stock, availableState, madeToOrder, popular, labor, packaging, countryTax, country, active, productCode, metalType, color, costPrice,
    } = req.body;

    const { img1, img2, img3, img4, img5 } = req.files;


    // Check for required fields and provide more specific error messages
    if (!title) return res.status(400).json({ success: false, message: 'Title is required!' });
    if (!desc) return res.status(400).json({ success: false, message: 'Description is required!' });
    if (!img1) return res.status(400).json({ success: false, message: 'Image 1 is required!' });
    if (totalPrice === undefined) return res.status(400).json({ success: false, message: 'Total price is required!' });
    if (sellingPrice === undefined) return res.status(400).json({ success: false, message: 'Selling price is required!' });
    if (!category) return res.status(400).json({ success: false, message: 'Category is required!' });
    if (!gender) return res.status(400).json({ success: false, message: 'Gender is required!' });
    if (stock === undefined) return res.status(400).json({ success: false, message: 'Stock is required!' });
    if (labor === undefined) return res.status(400).json({ success: false, message: 'Labor is required!' });
    if (packaging === undefined) return res.status(400).json({ success: false, message: 'Packaging is required!' });
    if (countryTax === undefined) return res.status(400).json({ success: false, message: 'Country tax is required!' });
    if (!country) return res.status(400).json({ success: false, message: 'Country is required!' });
    if (!productCode) return res.status(400).json({ success: false, message: 'Product code is required!' }); // New validation
    if (!metalType) return res.status(400).json({ success: false, message: 'Metal type is required!' }); // New validation
    if (!color) return res.status(400).json({ success: false, message: 'Color is required!' }); // New validation
    if (costPrice === undefined) return res.status(400).json({ success: false, message: 'Cost price is required!' }); // New validation

    // Sanitize and escape inputs
    const sanitizedTitle = xss(validator.trim(validator.escape(title)));
    const sanitizedDesc = xss(validator.trim(validator.escape(desc)));
    const sanitizedTotalPrice = validator.toFloat(totalPrice.toString());
    const sanitizedSellingPrice = validator.toFloat(sellingPrice.toString());
    const sanitizedCategory = xss(validator.trim(validator.escape(category)));
    const sanitizedSubCategory = xss(validator.trim(validator.escape(subCategory)));
    const sanitizedSize = size ? (Array.isArray(size) ? size : JSON.parse(size)) : [];
    const sanitizedWeight = weight ? (Array.isArray(weight) ? weight : JSON.parse(weight)) : [];
    const sanitizedPurity = purity ? (Array.isArray(purity) ? purity : JSON.parse(purity)) : [];
    const sanitizedGender = xss(validator.trim(validator.escape(gender)));
    const sanitizedStock = validator.toInt(stock.toString());
    const sanitizedAvailableState = availableState !== undefined ? validator.toBoolean(availableState.toString()) : true;
    const sanitizedMadeToOrder = madeToOrder !== undefined ? validator.toBoolean(madeToOrder.toString()) : false;
    const sanitizedPopular = popular !== undefined ? validator.toBoolean(popular.toString()) : false;
    const sanitizedLabor = validator.toFloat(labor.toString());
    const sanitizedPackaging = validator.toFloat(packaging.toString());
    const sanitizedCountryTax = validator.toFloat(countryTax.toString());
    const sanitizedCountry = xss(validator.trim(validator.escape(country)));
    const sanitizedActive = active ? xss(validator.trim(validator.escape(active))) : 'active';
    const sanitizedProductCode = xss(validator.trim(validator.escape(productCode)));
    const sanitizedMetalType = xss(validator.trim(validator.escape(metalType)));
    const sanitizedColor = xss(validator.trim(validator.escape(color)));
    const sanitizedCostPrice = validator.toFloat(costPrice.toString());



    // //upload images in cloudinary
    // const uploadedImg1 = img1 ? await cloudinary.uploader.upload(img1[0].path, { folder: 'products' }) : null;
    // const uploadedImg2 = img2 ? await cloudinary.uploader.upload(img2[0].path, { folder: 'products' }) : null;
    // const uploadedImg3 = img3 ? await cloudinary.uploader.upload(img3[0].path, { folder: 'products' }) : null;

    // console.log(uploadedImg1);
    // if (!uploadedImg1) {
    //   return res.status(400).json({ success: false, message: 'Image 1 upload failed or is empty!' });
    // }

    // Upload images to Cloudinary in parallel
    const uploadImage = async (file) => {
      if (!file) return null;
      return cloudinary.uploader.upload(file[0].path, { folder: 'products' });
    };

      const [uploadedImg1, uploadedImg2, uploadedImg3, uploadedImg4, uploadedImg5] = await Promise.all([
        uploadImage(img1),
        uploadImage(img2),
        uploadImage(img3),
        uploadImage(img4),
        uploadImage(img5),
      ]);

    if (!uploadedImg1) {
      return res.status(400).json({ success: false, message: 'Image 1 upload failed or is empty!' });
    }

    // Validate category
    const allowedCategories = ['rings', 'earrings', 'bracelets', 'bangles', 'mangalsutras', 'nosePins', 'headJewelleries', 'pendantSets', 'poojaAccessories', 'anklets', 'toeRings', 'homeDecors', 'necklace', 'kid',"brouche"];
    if (!allowedCategories.includes(sanitizedCategory)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid category!',
      });
    }

    // Validate gender
    const allowedGenders = ['men', 'women', 'kids'];
    if (!allowedGenders.includes(sanitizedGender)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid gender!',
      });
    }

    // Validate positive numbers
    if (sanitizedTotalPrice < 0 || sanitizedSellingPrice < 0 || sanitizedLabor < 0 || sanitizedPackaging < 0 || sanitizedCountryTax < 0 || sanitizedCostPrice < 0) {
      return res.status(400).json({
        success: false,
        message: 'Total price, selling price, labor, packaging, country tax, and cost price must be positive numbers!',
      });
    }

    if (relatedProducts && !Array.isArray(relatedProducts)) {
      return res.status(400).json({ success: false, message: 'Related products should be an array of product codes!' });
    }


    // Create the product
    const product = new Product({
      title: sanitizedTitle,
      desc: sanitizedDesc,
      img1: uploadedImg1.secure_url, // Cloudinary URL
      img2: uploadedImg2 ? uploadedImg2.secure_url : null,
      img3: uploadedImg3 ? uploadedImg3.secure_url : null,
      img4: uploadedImg4 ? uploadedImg4.secure_url : null,
      img5: uploadedImg5 ? uploadedImg5.secure_url : null,
      totalPrice: sanitizedTotalPrice,
      sellingPrice: sanitizedSellingPrice,
      category: sanitizedCategory,
      subCategory: sanitizedSubCategory,
      size: sanitizedSize,
      purity: sanitizedPurity,
      weight: sanitizedWeight,
      gender: sanitizedGender,
      stock: sanitizedStock,
      availableState: sanitizedAvailableState,
      madeToOrder: sanitizedMadeToOrder,
      popular: sanitizedPopular,
      labor: sanitizedLabor,
      packaging: sanitizedPackaging,
      countryTax: sanitizedCountryTax,
      country: sanitizedCountry,
      active: sanitizedActive,
      UserId: req.user._id,
      productCode: sanitizedProductCode,
      metalType: sanitizedMetalType,
      color: sanitizedColor,
      costPrice: sanitizedCostPrice,
      relatedProducts: relatedProducts || [],
    });

    // Save product to database

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully',
      product: product.toJSON(),
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        success: false,
        message: Object.values(err.errors).map(e => e.message).join(', '),
      });
    }
    return next(err);
  }
};

export const editProductAdmin = async (req, res, next) => {
  try {
    const { productID } = req.params;

    if (!productID) {
      return res.status(400).json({ success: false, message: 'Invalid Product ID!' });
    }

    const existingProduct = await Product.findById(productID);
    if (!existingProduct) {
      return res.status(404).json({ success: false, message: 'Product not found!' });
    }

    const {
      title, desc, totalPrice, sellingPrice, category, subCategory ,size, weight, purity, gender, stock, availableState, madeToOrder, popular, labor, packaging, countryTax, country, active, productCode, metalType, color, costPrice, relatedProducts, deleteImg1, deleteImg2, deleteImg3, deleteImg4, deleteImg5
    } = req.body;

    if (title !== undefined && !title) return res.status(400).json({ success: false, message: 'Title is required!' });
    if (desc !== undefined && !desc) return res.status(400).json({ success: false, message: 'Description is required!' });
    if (Object.prototype.hasOwnProperty.call(req.body, 'totalPrice') && totalPrice < 0) return res.status(400).json({ success: false, message: 'Total price must be a positive number!' });

    if (relatedProducts && !Array.isArray(relatedProducts)) {
      return res.status(400).json({ success: false, message: 'Related products should be an array of product codes!' });
    }

    const sanitizedData = {
      ...(title !== undefined && { title: xss(validator.trim(validator.escape(title))) }),
      ...(desc !== undefined && { desc: xss(validator.trim(validator.escape(desc))) }),
      ...(Object.prototype.hasOwnProperty.call(req.body, 'totalPrice') && { totalPrice: validator.toFloat(totalPrice.toString()) }),
      ...(sellingPrice !== undefined && { sellingPrice: validator.toFloat(sellingPrice.toString()) }),
      ...(category && { category: xss(validator.trim(validator.escape(category))) }),
      ...(subCategory && { subCategory: xss(validator.trim(validator.escape(subCategory))) }),
      ...(size && { size: Array.isArray(size) ? size : JSON.parse(size) }),
      ...(weight && { weight: Array.isArray(weight) ? weight : JSON.parse(weight) }),
      ...(purity && { purity: Array.isArray(purity) ? purity : JSON.parse(purity) }),
      ...(gender && { gender: xss(validator.trim(validator.escape(gender))) }),
      ...(stock !== undefined && { stock: validator.toInt(stock.toString()) }),
      ...(availableState !== undefined && { availableState: validator.toBoolean(availableState.toString()) }),
      ...(madeToOrder !== undefined && { madeToOrder: validator.toBoolean(madeToOrder.toString()) }),
      ...(popular !== undefined && { popular: validator.toBoolean(popular.toString()) }),
      ...(labor !== undefined && { labor: validator.toFloat(labor.toString()) }),
      ...(packaging !== undefined && { packaging: validator.toFloat(packaging.toString()) }),
      ...(countryTax !== undefined && { countryTax: validator.toFloat(countryTax.toString()) }),
      ...(country && { country: xss(validator.trim(validator.escape(country))) }),
      ...(active && { active: xss(validator.trim(validator.escape(active))) }),
      ...(productCode && { productCode: xss(validator.trim(validator.escape(productCode))) }),
      ...(metalType && { metalType: xss(validator.trim(validator.escape(metalType))) }),
      ...(color && { color: xss(validator.trim(validator.escape(color))) }),
      ...(costPrice !== undefined && { costPrice: validator.toFloat(costPrice.toString()) }),
      ...(relatedProducts && { relatedProducts }),
    };

    const deleteOldImage = async (existingImgUrl) => {
      if (existingImgUrl) {
        const publicId = existingImgUrl.split('/').pop().split('.')[0];
        await cloudinary.uploader.destroy(`products/${publicId}`);
      }
    };

    // Delete images if requested
    if (deleteImg1 === 'true') {
      await deleteOldImage(existingProduct.img1);
      sanitizedData.img1 = null;
    }
    if (deleteImg2 === 'true') {
      await deleteOldImage(existingProduct.img2);
      sanitizedData.img2 = null;
    }
    if (deleteImg3 === 'true') {
      await deleteOldImage(existingProduct.img3);
      sanitizedData.img3 = null;
    }
    if (deleteImg4 === 'true') {
      await deleteOldImage(existingProduct.img4);
      sanitizedData.img4 = null;
    }
    if (deleteImg5 === 'true') {
      await deleteOldImage(existingProduct.img5);
      sanitizedData.img5 = null;
    }

    if (req.files) {
      if (req.files.img1) {
        await deleteOldImage(existingProduct.img1);
        const uploadedImg1 = await cloudinary.uploader.upload(req.files.img1[0].path, { folder: 'products' });
        sanitizedData.img1 = uploadedImg1.secure_url;
      }
      if (req.files.img2) {
        await deleteOldImage(existingProduct.img2);
        const uploadedImg2 = await cloudinary.uploader.upload(req.files.img2[0].path, { folder: 'products' });
        sanitizedData.img2 = uploadedImg2.secure_url;
      }
      if (req.files.img3) {
        await deleteOldImage(existingProduct.img3);
        const uploadedImg3 = await cloudinary.uploader.upload(req.files.img3[0].path, { folder: 'products' });
        sanitizedData.img3 = uploadedImg3.secure_url;
      }
      if (req.files.img4) {
        await deleteOldImage(existingProduct.img4);
        const uploadedImg4 = await cloudinary.uploader.upload(req.files.img4[0].path, { folder: 'products' });
        sanitizedData.img4 = uploadedImg4.secure_url;
      }
      if (req.files.img5) {
        await deleteOldImage(existingProduct.img5);
        const uploadedImg5 = await cloudinary.uploader.upload(req.files.img5[0].path, { folder: 'products' });
        sanitizedData.img5 = uploadedImg5.secure_url;
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      productID,
      { $set: sanitizedData },
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      return res.status(500).json({ success: false, message: 'Failed to update the product!' });
    }

    res.status(200).json({ success: true, message: 'Product updated successfully!', product: updatedProduct.toJSON() });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({ success: false, message: Object.values(err.errors).map(e => e.message).join(', ') });
    }
    return next(err);
  }
};




// Fetch Products | Admin route
export const getProductsAdmin = async (req, res, next) => {
  try {
    const products = await Product.find();

    if (!products || products.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Products not found',
      });
    }

    // Sort products by createdAt in descending order
    const sortedProducts = products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Apply currency conversion
    const convertedProducts = sortedProducts.map(product => ({
      ...product.toObject(),
      totalPrice: (product.sellingPrice * req.conversionRate).toFixed(2),
      currency: req.currency,
    }));

    res.status(200).json({
      success: true,
      products: convertedProducts,
    });
  } catch (err) {
    return next(err);
  }
};


// Delete Product | Admin route
export const deleteProductAdmin = async (req, res, next) => {
  try {
    const { productID } = req.params;

    if (!productID) {
      return res.status(404).json({
        success: false,
        message: 'Invalid Product ID!'
      });
    }

    const product = await Product.findById(productID);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found!'
      });
    }

    await product.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Product Deleted Successfully!',
      product
    });
  } catch (err) {
    return next(err);
  }
};

export const getProductAdmin = async (req, res, next) => {
  try {
    const { productID } = req.params;

    if (!productID) {
      return res.status(404).json({
        success: false,
        message: 'Invalid Product ID!',
      });
    }

    const product = await Product.findById(productID);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found!',
      });
    }

    // Apply currency conversion
    const convertedSellingPrice = (product.sellingPrice * req.conversionRate).toFixed(2);

    res.status(200).json({
      success: true,
      message: 'Product fetched Successfully!',
      product: {
        ...product.toObject(),
        totalPrice: convertedSellingPrice,
        currency: req.currency,
      },
    });
  } catch (err) {
    return next(err);
  }
};


// // Get Product
export const getProduct = async (req, res, next) => {
  try {
    const { productID } = req.params;

    if (!productID) {
      return res.status(404).json({
        success: false,
        message: 'Invalid Product ID!',
      });
    }

    // Fetch the main product by ID
    const product = await Product.findById(productID);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found!',
      });
    }

    // Fetch related products
    const relatedProducts = await Product.find({
      productCode: { $in: product.relatedProducts || [] },
    });


    const convertedSellingPrice = (product.sellingPrice * req.conversionRate).toFixed(2);


    res.status(200).json({
      success: true,
      message: 'Product fetched Successfully!',
      product: {
        ...product.toObject(),
        totalPrice: convertedSellingPrice, // Overwriting the sellingPrice field
        currency: req.currency,
        relatedProducts: relatedProducts.map(rp => ({
          _id: rp._id,
          title: rp.title,
          img1: rp.img1,
          sellingPrice: rp.sellingPrice,
          totalPrice: (rp.sellingPrice * req.conversionRate).toFixed(2),
          productCode: rp.productCode,
        })),
      },
    });
  } catch (err) {
    return next(err);
  }
};


// get all product
export const getAllProducts = async (req, res, next) => {
  try {
    const {
      page = 1, limit = 10, search = '', category, subCategory, gender, price, sort = 'newest', productCode,
    } = req.query;

    const offset = (page - 1) * limit;

    // Filters
    const filters = {};
    const regexOptions = 'i'; // Case-insensitive regex search for text fields

    if (search) {
      filters.$or = [
        { title: new RegExp(search, regexOptions) },
        { category: new RegExp(search, regexOptions) },
        { subCategory: new RegExp(search, regexOptions) },
      ];
    }
    if (productCode) {
      filters.productCode = productCode;
    }
    if (price) {
      const priceRanges = price.split(',');  // Split the multiple price ranges
      const priceFilters = priceRanges.map(range => {
        const [minPrice, maxPrice] = range.split('-').map(Number);
        if (isNaN(minPrice) || (maxPrice && isNaN(maxPrice))) {
          return null;  // If invalid range, return null
        }
        return maxPrice
          ? { totalPrice: { $gte: minPrice, $lte: maxPrice } }
          : { totalPrice: { $lte: minPrice } };
      }).filter(Boolean); // Remove any invalid ranges
    
      // Combine the multiple price filters with OR logic
      if (priceFilters.length > 0) {
        filters.$or = priceFilters;
      }
    }
    if (category) {
      filters.category = { $in: category.split(',') };
    }
    if (subCategory) {
      filters.subCategory = { $in: subCategory.split(',') };
    }
    if (gender) {
      filters.gender = { $in: gender.split(',') };
    }

    // Sorting
    let sortOptions = { createdAt: -1 }; // Default sort by newest
    if (sort === 'name') sortOptions = { title: 1 }; // Sort by name A-Z
    else if (sort === 'price') sortOptions = { sellingPrice: 1 }; // Sort by price from low to high
    else if (sort === 'oldest') sortOptions = { createdAt: 1 }; // Sort by oldest first

    // Query products and count total
    const productsQuery = Product.find(filters)
      .skip(offset)
      .limit(parseInt(limit, 10))
      .sort(sortOptions)
      .lean();

    const countQuery = Product.countDocuments(filters);

    const [products, count] = await Promise.all([productsQuery, countQuery]);

    // Format Products
    const formattedProducts = await Promise.all(products.map(async (product) => {
      const relatedProducts = await Product.find({
        productCode: { $in: product.relatedProducts || [] },
      }).lean();

      const createdDate = new Date(product.createdAt);
      const formattedDate = createdDate.toISOString().split('T')[0].replace(/-/g, '');
      const uniqueId = `${product.title}${formattedDate}`;

      // Overwrite sellingPrice with the converted price
      const convertedSellingPrice = (product.sellingPrice * req.conversionRate).toFixed(2);


      return {
        ...product,
        uniqueId,
        totalPrice: convertedSellingPrice, // Overwriting the sellingPrice field
        currency: req.currency, // Currency type (INR, USD, etc.)
        relatedProducts: relatedProducts.map(rp => ({
          _id: rp._id,
          title: rp.title,
          img1: rp.img1,
          totalPrice: (rp.sellingPrice * req.conversionRate).toFixed(2), // Related product's converted price
          currency: req.currency,
        })),
      };
    }));

    // Response
    res.status(200).json({
      success: true,
      message: 'Products fetched successfully!',
      products: formattedProducts,
      pagination: {
        total: count,
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (err) {
    return next(err);
  }
};
