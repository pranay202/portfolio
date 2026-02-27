import mongoose from 'mongoose';

const { Schema } = mongoose;

// Add indexes to frequently queried fields
const productSchema = new Schema({
    productID: {
        type: String,
        default: () => new mongoose.Types.ObjectId().toString(),
        unique: true,
        required: true,
        index: true, // Index for faster lookups
    },  
    title: {
        type: String,
        required: true,
        index: true, // Indexed for faster text searches
    },
    desc: {
        type: String,
        required: true,
    },
    img1: {
        type: String, // Storing base64 or URL as a string
        required: true,
    },
    img2: String,
    img3: String,
    img4: String,
    img5: String,
    totalPrice: {
        type: Number,
        required: true,
    },
    sellingPrice: {
        type: Number,
        required: true,
    },
    category: {
        type: String,
        enum: ['rings', 'earrings', 'bracelets', 'bangles', 'mangalsutras', 'nosePins', 'headJewelleries', 'pendantSets', 'kid', 'poojaAccessories', 'anklets', 'toeRings', 'homeDecors', 'necklace',"brouche"],
        required: true,
        index: true, // Indexed for filtering by category
    },
    subCategory: {
        type: String,
        require: false,
        index: true
    },
    size: {
        type: [String], // Array of strings
        default: [], // Default to empty array if not provided
    },
    weight: {
        type: [String], // Array of strings
        default: [], // Default to empty array if not provided
    },
    purity: {
        type: [String], // Array of strings
        default: [], // Default to empty array if not provided
    },
    gender: {
        type: String,
        enum: ['men', 'women', 'kids'],
        required: true,
        index: true, // Indexed for filtering by gender
    },
    stock: {
        type: Number,
        required: true,
    },
    availableState: {
        type: Boolean,
        default: true,
        required: true,
    },
    madeToOrder: {
        type: Boolean,
        default: false,
        required: true,
    },
    popular: {
        type: Boolean,
        default: false,
        required: true,
    },
    labor: {
        type: Number,
        required: true,
    },
    packaging: {
        type: Number,
        required: true,
    },
    countryTax: {
        type: Number,
        required: true,
    },
    country: {
        type: String,
        required: true,
    },
    active: {
        type: String,
        enum: ['freeze', 'active'],
        default: 'active',
        required: true,
    },
    // new add field as per client 
    productCode: {
        type: String,
        required: true,
    },
    relatedProducts: {
        type: [String], // Array of productCodes
        default: [],    // Initialize with an empty array
    },
    metalType: {
        type: String,
        required: true,
    },
    color: {
        type: String,
        required: true,
    },
    costPrice: {
        type: Number,
        required: true,
    },
}, { timestamps: true });

// Index the timestamps for faster sorting by creation date
productSchema.index({ createdAt: -1 });

// Compile the model if not already compiled
const Product = mongoose.models.ProductSns || mongoose.model('ProductSns', productSchema);

export default Product;