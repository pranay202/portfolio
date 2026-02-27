import Discount from "../models/discountModel.js";
import Cart from "../models/cartModel.js";

export const addDiscountCode = async (req, res) => {
    try {
        const { code, discountPercentage, usageLimit, expiresAt } = req.body;

        // Validate the input
        if (!code || !discountPercentage) {
            return res.status(400).json({ message: 'Code and discountPercentage are required' });
        }

        if (discountPercentage < 0 || discountPercentage > 100) {
            return res.status(400).json({ message: 'Discount percentage must be between 0 and 100' });
        }

        // Check if the discount code already exists
        const existingDiscount = await Discount.findOne({ code: code.toUpperCase() });
        if (existingDiscount) {
            return res.status(400).json({ message: 'This discount code already exists' });
        }

        // Create the new discounts
        const discount = new Discount({
            code: code.toUpperCase(),
            discountPercentage,
            usageLimit: usageLimit || 1,
            expiresAt: expiresAt || null,
        });

        await discount.save();

        res.status(201).json({ message: 'Discount code added successfully', discount });
    } catch (error) {
        console.error('Error adding discount code:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};



export const applyDiscountCode = async (req, res) => {
    try {
        const { code } = req.body;
        const userId = req.user._id;

        if (!code) {
            return res.status(400).json({ message: 'Discount code is required' });
        }

        const discount = await Discount.findOne({ code: code.toUpperCase() });

        if (!discount) {
            return res.status(404).json({ message: 'Invalid discount code' });
        }

        if (discount.expiresAt && new Date() > discount.expiresAt) {
            return res.status(400).json({ message: 'This discount code has expired' });
        }

        if (discount.usedBy.includes(userId)) {
            return res.status(400).json({ message: 'You have already used this discount code' });
        }

        const cart = await Cart.findOne({ userId });

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Your cart is empty. Add items to your cart before applying a discount.' });
        }

        // Calculate and apply discount
        const discountAmount = (cart.totalCartPrice * discount.discountPercentage) / 100;
        const discountedPrice = cart.totalCartPrice - discountAmount;

        cart.discountApplied = {
            code: discount.code,
            discountPercentage: discount.discountPercentage,
            discountAmount,
        };

        // Mark the discount as used and save the cart
        discount.usedBy.push(userId);
        await Promise.all([cart.save(), discount.save()]);

        res.status(200).json({
            message: 'Discount applied successfully',
            cart: {
                ...cart.toObject(),
                totalCartPrice: discountedPrice, // Include discounted price for clarity
            },
        });
    } catch (error) {
        console.error('Error applying discount code:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};



export const removeDiscountCode = async (req, res) => {
    try {
        const userId = req.user._id;

        // Fetch the user's cart
        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(400).json({ message: 'Cart not found.' });
        }

        if (!cart.discountApplied) {
            return res.status(400).json({ message: 'No discount code applied to your cart.' });
        }

        const discountCode = cart.discountApplied.code;

        // Fetch the discount associated with the code
        const discount = await Discount.findOne({ code: discountCode });

        if (discount) {
            // Remove the user from the discount's `usedBy` array
            discount.usedBy = discount.usedBy.filter(id => id.toString() !== userId.toString());
            await discount.save();
        }

        // Clear the discount from the cart
        cart.discountApplied = null;
        await cart.save();

        res.status(200).json({
            message: 'Discount code removed successfully.',
            cart,
        });
    } catch (error) {
        console.error('Error removing discount code:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const checkDiscount = async (req, res) => {
    try {
        const userId = req.user._id;
        const conversionRate = req.conversionRate || 1; // Conversion rate from middleware
        const currency = req.currency || 'QAR'; // Currency from middleware

        const cart = await Cart.findOne({ userId });

        if (cart && cart.discountApplied) {
            const discountDetails = cart.discountApplied;

            // Calculate converted discount details
            const convertedDiscountDetails = {
                ...discountDetails,
                discountAmount: (discountDetails.discountAmount * conversionRate).toFixed(2), // Convert discount amount
                totalAfterDiscount: (discountDetails.totalAfterDiscount * conversionRate).toFixed(2), // Convert total after discount
            };

            return res.status(200).json({
                discountApplied: convertedDiscountDetails,
                currency, // Include currency in the response
            });
        }

        return res.status(200).json({ discountApplied: null, currency });
    } catch (error) {
        console.error("Error checking discount:", error);
        return res.status(500).json({ message: "Internal server error." });
    }
};


export const getLatestDiscount = async (req, res) => {
    try {
        // Find the latest discount
        const latestDiscount = await Discount.findOne()
            .sort({ createdAt: -1 }) // newest first
            .lean();

        if (!latestDiscount) {
            return res.status(404).json({
                success: false,
                message: "No discount found",
            });
        }

        // Check if expired
        const now = new Date();
        if (latestDiscount.expiresAt && new Date(latestDiscount.expiresAt) < now) {
            return res.status(404).json({
                success: false,
                message: "Discount code has expired",
            });
        }

        return res.status(200).json({
            success: true,
            data: latestDiscount,
        });
    } catch (error) {
        console.error("Error fetching latest discount:", error);
        return res.status(500).json({
            success: false,
            message: "Server error while fetching latest discount",
        });
    }
};

