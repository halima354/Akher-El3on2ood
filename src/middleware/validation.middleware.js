export const validation = (schema) => {
    return (req, res, next) => {
        const inputData = { ...req.body, ...req.query, ...req.params };
        if (req.file || req.files?.length) {
            inputData.file = { ...req.file, ...req.files };
        }
        
        // أضف { convert: true } للتأكد من تحويل النص "2" إلى رقم 2
        const validationResult = schema.validate(inputData, { abortEarly: false, convert: true });
        
        if (validationResult.error) {
            return res.status(400).json({ message: "validation error", details: validationResult.error.details });
        }
        return next();
    }
}