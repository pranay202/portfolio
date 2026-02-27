import mongoose from 'mongoose';
import Address from "../models/addressModel.js"; // Import the Address model


export const addAddress = async (req, res) => {
    try {
        const { name, mobileNo, address, pincode, city, state, country, landmark } = req.body;
        const userId = req.user._id;  

        // Validate required fields
        if (!name || !mobileNo || !address || !state || !country) {
            return res.status(400).json({ message: 'Please provide all required fields: name, mobileNo, address, pincode, city, state, and country.' });
        }

        // Create new address object
        const newAddress = new Address({
            userId,
            name,
            mobileNo,
            address,
            pincode,
            city,
            state,
            country,
            landmark
        });

        // Save address to database
        const savedAddress = await newAddress.save();

        return res.status(201).json({ message: "Address added successfully", address: savedAddress });
    } catch (error) {
        console.error('Error adding address:', error);

        // Check if it's a validation error from Mongoose
        if (error.name === 'ValidationError') {
            return res.status(400).json({ message: 'Validation error: ' + error.message });
        }

        // For other unexpected errors
        return res.status(500).json({ message: 'Internal server error. Please try again later.' });
    }
};


// @route    PUT /api/addresses/:id
// @desc     Update an existing address for the authenticated user
// @access   Private
export const updateAddress = async (req, res) => {
    try {
        const userId = req.user._id;  // Get userId from req.user injected by the isAuthenticated middleware
        const addressId = req.params.id; // Get address ID from the request params
        const { name, mobileNo, address, pincode, city, state, country, landmark } = req.body;

        // Validate addressId
        if (!mongoose.Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({ message: 'Invalid addressId' });
        }

        // Find the address by ID and ensure it belongs to the authenticated user
        let addressToUpdate = await Address.findOne({ _id: addressId, userId });

        if (!addressToUpdate) {
            return res.status(404).json({ message: "Address not found" });
        }

        // Update the address fields
        addressToUpdate.name = name || addressToUpdate.name;
        addressToUpdate.mobileNo = mobileNo || addressToUpdate.mobileNo;
        addressToUpdate.address = address || addressToUpdate.address;
        addressToUpdate.pincode = pincode || addressToUpdate.pincode;
        addressToUpdate.city = city || addressToUpdate.city;
        addressToUpdate.state = state || addressToUpdate.state;
        addressToUpdate.country = country || addressToUpdate.country;
        addressToUpdate.landmark = landmark || addressToUpdate.landmark;

        // Save the updated address
        const updatedAddress = await addressToUpdate.save();

        return res.status(200).json({ message: 'Address updated successfully', address: updatedAddress });
    } catch (error) {
        console.error('Error updating address:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};

// @route    GET /api/addresses
// @desc     Get all addresses for the authenticated user
// @access   Private
export const getAddresses = async (req, res) => {
    try {
        const userId = req.user._id;  // Get userId from req.user injected by the isAuthenticated middleware

        // Fetch all addresses for the user
        const addresses = await Address.find({ userId });

        if (!addresses.length) {
            return res.status(404).json({ message: "No addresses found" });
        }

        return res.status(200).json({ addresses });
    } catch (error) {
        console.error('Error fetching addresses:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};

// @route    DELETE /api/addresses/:id
// @desc     Delete an address for the authenticated user
// @access   Private
export const deleteAddress = async (req, res) => {
    try {
        const userId = req.user._id;  // Get userId from req.user injected by the isAuthenticated middleware
        const addressId = req.params.id; // Get address ID from the request params

        // Validate addressId
        if (!mongoose.Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({ message: 'Invalid addressId' });
        }

        // Find the address by ID and ensure it belongs to the authenticated user
        const addressToDelete = await Address.findOne({ _id: addressId, userId });

        if (!addressToDelete) {
            return res.status(404).json({ message: "Address not found" });
        }

        // Delete the address
        await addressToDelete.deleteOne();

        return res.status(200).json({ message: 'Address deleted successfully' });
    } catch (error) {
        console.error('Error deleting address:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
