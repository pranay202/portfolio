import Discount from "../models/discountModel.js";
import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";
import mongoose from "mongoose";

export const updateCart = async (req, res) => {
    try {
        const { productId, quantity, size, purity, weight } = req.body;
        const userId = req.user._id; // Get userId from req.user injected by middleware

        // Validate productId
        if (!mongoose.Types.ObjectId.isValid(productId)) {
            return res.status(400).json({ message: 'Invalid productId' });
        }

        if (quantity < 0) {
            return res.status(400).json({ message: 'Quantity must be greater than or equal to zero' });
        }

        // Fetch the user's cart or create a new one if not present
        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({ userId, items: [] });
        }

        // Fetch the product details
        const product = await Product.findById(productId);

        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        // Check if the item already exists in the cart
        const existingItemIndex = cart.items.findIndex(
            (item) => item.productId.toString() === productId
        );

        if (existingItemIndex > -1) {
            // If item exists, update the quantity or remove it if quantity is 0
            if (quantity === 0) {
                cart.items.splice(existingItemIndex, 1); // Remove the item
            } else {
                // Update the existing item's attributes
                cart.items[existingItemIndex].quantity = quantity;
                cart.items[existingItemIndex].size = size || cart.items[existingItemIndex].size;
                cart.items[existingItemIndex].purity = purity || cart.items[existingItemIndex].purity;
                cart.items[existingItemIndex].weight = weight || cart.items[existingItemIndex].weight;
                cart.items[existingItemIndex].totalPrice = quantity * product.sellingPrice;
            }
        } else {
            // Add the item if it doesn't exist and quantity is greater than 0
            if (quantity > 0) {
                cart.items.push({
                    productId,
                    quantity,
                    price: product.sellingPrice,
                    totalPrice: quantity * product.sellingPrice,
                    size,
                    purity,
                    weight,
                });
            }
        }

        // Check if the cart is empty after the update
        if (cart.items.length === 0 && cart.discountApplied) {
            const discountCode = cart.discountApplied.code;

            // Fetch the discount associated with the code
            const discount = await Discount.findOne({ code: discountCode });

            if (discount) {
                // Remove the user from the discount's `usedBy` array
                discount.usedBy = discount.usedBy.filter((id) => id.toString() !== userId.toString());
                await discount.save();
            }

            // Clear the discount from the cart
            cart.discountApplied = null;
        }

        // Save the updated cart
        await cart.save();

        return res.status(200).json({ message: 'Cart updated successfully', cart });
    } catch (error) {
        console.error('Error updating cart:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};



// Get the cart for the authenticated user
export const getCart = async (req, res) => {
    try {
        const userId = req.user._id; // Get userId from req.user
        const conversionRate = req.conversionRate;
        const currency = req.currency;

        // Fetch the cart for the user
        let cart = await Cart.findOne({ userId }).populate({
            path: 'items.productId',
            select: 'title img1 sellingPrice stock size',
        });

        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        // Filter out invalid items
        const originalItemCount = cart.items.length;
        cart.items = cart.items.filter(item => item.productId);

        if (cart.items.length < originalItemCount) {
            await cart.save();
        }

        // Calculate totalCartPrice
        let totalCartPrice = 0;
        cart.items.forEach(item => {
            if (item.productId && item.productId.sellingPrice != null) {
                item.totalPrice = item.quantity * item.productId.sellingPrice;
                totalCartPrice += item.totalPrice;
            }
        });

        // Apply discount
        let afterDiscountCartPrice = totalCartPrice;
        if (cart.discountApplied && cart.discountApplied.discountPercentage > 0) {
            const discountAmount = (totalCartPrice * cart.discountApplied.discountPercentage) / 100;
            afterDiscountCartPrice -= discountAmount;
        }

        console.log(afterDiscountCartPrice, "after discount cart price ")

        // Convert prices to user's currency
        const convertedTotalCartPrice = (totalCartPrice * conversionRate).toFixed(2);

        const valueAfterDiscount = afterDiscountCartPrice * conversionRate

        let deliveryPrice;

        if (valueAfterDiscount > 500) {
            deliveryPrice = 0;
        } else {
            deliveryPrice = 10;
        }

        const convertedAfterDiscountCartPrice = ((afterDiscountCartPrice * conversionRate) + deliveryPrice ).toFixed(2);

        // Format cart details for the response
        const cartDetails = {
            _id: cart._id,
            userId: cart.userId,
            items: cart.items.map(item => ({
                productId: item.productId ? item.productId._id : null,
                title: item.productId ? item.productId.title : 'Unknown product',
                image: item.productId ? item.productId.img1 : null,
                price: item.productId ? (item.productId.sellingPrice * conversionRate).toFixed(2) : 0,
                quantity: item.quantity,
                totalPrice: (item.totalPrice * conversionRate).toFixed(2),
                stock: item.productId ? item.productId.stock : 0,
                size: item.size,
                weight: item.weight,
                purity: item.purity,
            })),
            totalCartPrice: convertedTotalCartPrice,
            afterDiscountCartPrice: convertedAfterDiscountCartPrice,
            discountApplied: cart.discountApplied || null,
            cartStatus: cart.cartStatus,
            deliveryCharge: deliveryPrice,
            currency,
            updatedAt: cart.updatedAt,
        };


        return res.status(200).json({ cart: cartDetails });
    } catch (error) {
        console.error('Error fetching cart:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
// 