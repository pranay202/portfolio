import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

// Configure Nodemailer Transporter
const transporter = nodemailer.createTransport({
    service: "Gmail",
    host: "smtp.gmail.com",
    port: 587,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

export const sendContactEmail = async ({ name, email, phoneNumber, referralSource, message }) => {
    const mailOptions = {
        from: `"DKRAJ JEWELS" <${process.env.EMAIL_USER}>`,
        to: "dkrajjewelsasia@gmail.com",
        subject: "New Contact Form Submission",
        html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone Number:</strong> ${phoneNumber}</p>
        <p><strong>Referral Source:</strong> ${referralSource || "Not Provided"}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error("Failed to send contact email:", error);
        throw new Error("Email service failed. Please try again later.");
    }
};