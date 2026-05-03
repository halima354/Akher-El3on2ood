import nodemailer from "nodemailer";
import { asyncHandler } from "../../../utils/response/error.response.js";
export const contactUs = asyncHandler(async (req, res) => {
    const { name, email, phone, message } = req.body;
    console.log(req.body)
    const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASSWORD
    }
    })
    await transporter.sendMail({
    from: `"A5er El 3on2ood" <${email}>`,
    to: process.env.EMAIL,
    subject: `New Contact Message from ${name}`,
    html: `
        <h3>New Message</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone}</p>
        <p><b>Message:</b> ${message}</p>
    `
    })
    console.log("Message sent: %s");
    res.json({ message: "Message sent successfully" });
})