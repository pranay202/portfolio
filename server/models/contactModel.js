import mongoose from 'mongoose';

const { Schema } = mongoose;

const contactSchema = new Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name should have at least 2 characters'],
            maxlength: [50, 'Name should not exceed 50 characters'],
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            trim: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
        },
        phoneNumber: {
            type: String,
            required: [true, 'Phone number is required'],
            match: [/^\d{10}$/, 'Phone number must be 10 digits'],
        },
        referralSource: {
            type: String,
            default: 'Other',
        },
        message: {
            type: String,
            required: [true, 'Message is required'],
            trim: true,
            minlength: [10, 'Message should have at least 10 characters'],
            maxlength: [500, 'Message should not exceed 500 characters'],
        },
    },
    { timestamps: true }
);

const Contact = mongoose.models.Contact || mongoose.model('ContactSns', contactSchema);

export default Contact;
