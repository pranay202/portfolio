import Contact from '../models/contactModel.js';
import { sendContactEmail } from '../Services/contactEmailService.js';


export const createContact = async (req, res) => {
    try {
        const { name, email, phoneNumber, referralSource, message } = req.body;

        if (!name || !email || !phoneNumber || !message) {
            return res.status(400).json({ message: 'All required fields must be filled' });
        }

        const newContact = new Contact({ name, email, phoneNumber, referralSource, message });
        await newContact.save();

        await sendContactEmail({ name, email, phoneNumber, referralSource, message });

        return res.status(201).json({ message: 'Contact form submitted successfully' });
    } catch (error) {
        console.error('Error creating contact:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};


export const getAllContacts = async (req, res) => { 
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        return res.status(200).json({ contacts });
    } catch (error) {
        console.error('Error fetching contacts:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};


export const getContactById = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }
        return res.status(200).json({ contact });
    } catch (error) {
        console.error('Error fetching contact:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};


export const deleteContact = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);
        if (!contact) {
            return res.status(404).json({ message: 'Contact not found' });
        }

        await contact.deleteOne();
        return res.status(200).json({ message: 'Contact deleted successfully' });
    } catch (error) {
        console.error('Error deleting contact:', error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};
