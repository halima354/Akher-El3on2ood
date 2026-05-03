import joi from 'joi'
const parseJsonArray = (value, helpers) => {
    try {
        if (typeof value === 'string') {
            if (value.startsWith('[') && value.endsWith(']')) {
                return JSON.parse(value);
            }
            return value;
        }
        return value;
    } catch (e) {
        return value;
    }
};
export const createProduct = joi.object().keys({
    name : joi.string().min(4).max(50).trim().required(),
    code: joi.string().min(3).max(100).trim().required(),
    type: joi.string().min(2).max(50).trim().required(),
    base_price: joi.number().min(0).max(500000),
    categoryId: joi.number().integer().required(),
    discountPercentage: joi.number().min(0).max(100).default(0).optional(),
    Product_size: joi.custom(parseJsonArray).message("Size must be a valid array").default([]),
    color: joi.custom(parseJsonArray).message("Color must be a valid array").default([]),
    isAvailable: joi.boolean().default(true),
    file: joi.object().options({allowUnknown: true}),
    productId: joi.number().integer(), // .required()
}).required()

export const updateProduct = joi.object().keys({
    productId: joi.number().integer().required(),
    name: joi.string().min(4).max(50).trim(),
    code: joi.string().min(3).max(100).trim() ,
    type: joi.string().min(2).max(50).trim() ,
    description: joi.string().min(3).max(50000).trim(),
    base_price: joi.number().min(0),
    discountPercentage: joi.number().min(0).max(100),
    Product_size: joi.custom(parseJsonArray).optional(),
    color: joi.custom(parseJsonArray).optional(),
    categoryId: joi.number().integer(),
    isAvailable: joi.boolean(),
    file: joi.object().options({allowUnknown: true}),
}).required()

export const deleteProduct = joi.object().keys({
    id: joi.number().integer().required(),
}).required()

export const getProduct =  joi.object().keys({
    productId: joi.number().integer().required(),
}).required()

export const filterProducts = joi.object({
    name: joi.string().min(4).max(50).trim(),
    Product_size: joi.custom(parseJsonArray).optional(),
    type: joi.string().min(2).max(50).trim(),
    categoryId: joi.number().integer().optional(), 
    minPrice: joi.number().min(0),
    maxPrice: joi.number().min(0),
    isAvailable: joi.string().valid('true', 'false', '1', '0'),
    onSale: joi.string().valid('true', 'false'),
    page: joi.number().integer().min(1),
    size: joi.number().integer().min(1),
    sortField: joi.string().valid('createdAt', 'base_price', 'discountPercentage', 'name').optional(), // أضف الحقول المسموح بالترتيب بها هنا
    sortOrder: joi.string().valid('ASC', 'DESC').optional()
}).required();