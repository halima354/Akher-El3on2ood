import { asyncHandler } from "../../../utils/response/error.response.js";
import jwt from "jsonwebtoken"; // لازم تعمل npm i jsonwebtoken

export const login = asyncHandler(async (req, res) => {
    const { phone, password } = req.body;
    
    if (phone === process.env.ADMIN_PHONE && password === process.env.ADMIN_PASSWORD) {
        // إنشاء توكن (الكارنيه)
        const token = jwt.sign(
            { role: 'admin' }, 
            process.env.JWT_SECRET || 'A5erEl3on2oodSecret', 
            { expiresIn: '30d' }
        );

        return res.status(200).json({ 
            message: "Login success", 
            token // بنبعت التوكن للفرونت
        });
    }
    return res.status(401).json({ message: "Wrong phone or password" });
});