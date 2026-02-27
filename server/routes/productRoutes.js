import express from 'express';
import { createProductAdmin, getProductsAdmin, deleteProductAdmin, getProductAdmin, editProductAdmin, getProduct, getAllProducts } from '../controllers/productControllers.js';
import { isAuthenticated, isAdminUser } from '../middlewares/auth.js';
import { fetchCountryAndConversionRate } from '../middlewares/conversion.js';
import upload from '../middlewares/upload.middleware.js'; 

const router = express.Router();

router.post(
  '/admin/product-create',
  isAuthenticated,
  isAdminUser,
  upload.fields([{ name: 'img1' }, { name: 'img2' }, { name: 'img3' }, { name: 'img4' }, { name: 'img5' }]),
  createProductAdmin
);

router.put(
  '/admin/product/update/:productID',
  isAuthenticated,
  isAdminUser,
  upload.fields([{ name: 'img1' }, { name: 'img2' }, { name: 'img3' }, { name: 'img4' }, { name: 'img5' }]),
  editProductAdmin
);

router.get('/admin/products', isAuthenticated, isAdminUser, fetchCountryAndConversionRate, getProductsAdmin);
router.delete('/admin/product/delete/:productID', isAuthenticated, isAdminUser,  deleteProductAdmin);
router.get('/admin/product/:productID', isAuthenticated, isAdminUser, fetchCountryAndConversionRate, getProductAdmin);

router.get('/product/:productID', fetchCountryAndConversionRate, getProduct);
router.get('/products', fetchCountryAndConversionRate, getAllProducts);

export default router;