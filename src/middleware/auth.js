import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET || 'A5erEl3on2oodSecret'
        );

        req.user = decoded; // مهم جدًا
        next();

    } catch (err) {
        // بدل next(new Error) استخدم رص استجابة صريح بـ 401
        return res.status(401).json({ message: "Invalid token" });
    }
};