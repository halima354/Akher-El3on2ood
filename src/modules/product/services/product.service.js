import { Op,Sequelize  } from "sequelize"
import CategoryModel from "../../../DB/model/Category.model.js"
import productModel from "../../../DB/model/Product.model.js"
import { cloud } from "../../../utils/multer/cloudinary.js"
import { pagination } from "../../../utils/pagination/pagination.js"
import { asyncHandler } from "../../../utils/response/error.response.js"
import successResponse from "../../../utils/response/success.response.js"

const populateList = [
    { model: CategoryModel },
]
export const getProducts = asyncHandler(
    async(req, res,next ) => {
        
        const {page, size} =req.query
    const data =  await pagination({
        model :productModel,
        page,
        size,
        populate: populateList
    })
        return successResponse({ res, data })
})

export const getProduct = asyncHandler(async (req, res, next) => {
    const { productId } = req.params
    const product = await productModel.findByPk(productId, {
    include: [
    {
        model: CategoryModel,
        as: 'Category',
    }],
})
    if (!product) {
    return next(new Error('not found this product'))
    }
    return successResponse({ res, data: { product } });
})


export const filterProducts = asyncHandler(async (req, res, next) => {
    // 1. استخراج القيم من Query String مع إضافة معايير الترتيب الجديدة
    const { 
        page, 
        size, 
        categoryId, 
        name, 
        isAvailable, 
        minPrice, 
        maxPrice, 
        onSale, 
        Product_size, 
        type,
        sortField, // الحقل المراد الترتيب بناءً عليه
        sortOrder  // اتجاه الترتيب (ASC أو DESC)
    } = req.query;

    const filter = {};

    // 2. تحويل الـ categoryId لرقم صريح
    if (categoryId) {
        filter.categoryId = Number(categoryId);
    }

    // 3. إصلاح فلتر isAvailable
    if (isAvailable !== undefined) {
        filter.isAvailable = (isAvailable === 'true' || isAvailable === '1');
    }

    // --- يمكنك إضافة باقي الفلاتر (السعر، النوع، إلخ) هنا بنفس الطريقة ---

    // 4. تحديد منطق الترتيب (Logic)
    // إذا أرسلت sortField استخدمه، وإلا استخدم createdAt كافتراضي
    const finalSortField = sortField || 'createdAt';
    // إذا أرسلت sortOrder استخدمه، وإلا استخدم DESC كافتراضي
    const finalSortOrder = sortOrder || 'DESC';

    // 5. استدعاء دالة الـ pagination
    const data = await pagination({
        model: productModel,
        filter,
        size,
        page,
        // نمرر الترتيب الديناميكي هنا
        sort: [[finalSortField, finalSortOrder]], 
        populate: populateList
    });

    // 6. إرجاع الرد الناجح
    return successResponse({ 
        res, 
        data: { 
            result: data.result, 
            count: data.count, 
            page: Number(data.page), 
            size: Number(data.size) 
        } 
    });
});


export const updateProduct =asyncHandler(async(req, res, next) =>{
    const {productId }=req.params
    const product =  await productModel.findOne({ where: { id: productId } });
        if (!product) {
        return next(new Error("not found any product with this id "))
        }
    if(req.files?.length) {
        const allImages= []
        for (const file of req.files) {
            const {secure_url, public_id}= await cloud.uploader.upload(file.path,{folder: "e-commerce/product"})
            allImages.push({secure_url, public_id})
        }
        req.body.attachments =  allImages
        }
        if (req.body.Product_size && typeof req.body.Product_size === "string") {
    req.body.Product_size = JSON.parse(req.body.Product_size);
}

if (req.body.color && typeof req.body.color === "string") {
    req.body.color = JSON.parse(req.body.color);
}
        const basePrice = req.body.base_price ?? product.base_price
        const discount = req.body.discountPercentage ?? product.discountPercentage
        let final_price = basePrice
        if (discount > 0) {
        final_price = basePrice - (basePrice * discount / 100)
    }
    req.body.final_price = final_price
        if (req.body.categoryId) {
        const category = await CategoryModel.findOne({ where: { id: req.body.categoryId } });
        if (!category) {
        return next(new Error("Category not found"));
        }
    }
    await product.update(req.body);
    return successResponse({res , data:{product}})
})

export const createProduct= asyncHandler(async(req, res, next) =>{
    const {name, color, categoryId , base_price, isAvailable, discountPercentage = 0,  Product_size, type, code } = req.body
    const category = await CategoryModel.findOne({ where: { id: categoryId } });
    if (!category) {
        return next (new Error("Category not found"))
    }
    let final_price = base_price
    if (discountPercentage > 0) {
        final_price = base_price - (base_price * discountPercentage / 100)
    }
    const allImages =[]
    for (const file of  req.files) {
        const {secure_url, public_id}= await cloud.uploader.upload(file.path,{folder: "e-commerce/product"})
        allImages.push({secure_url, public_id})
    }
    const product = await productModel.create({
        name,
        base_price,
        categoryId ,
        attachments: allImages,
        Product_size: typeof Product_size === "string" ? JSON.parse(Product_size) : (Product_size || []),
        color: typeof color === "string" ? JSON.parse(color) : (color || []),
        isAvailable,
        type,
        code,
        discountPercentage,
        final_price,
    })
    return successResponse({res , data:{product}})
})

export const deleteProduct = asyncHandler(async(req, res, next) => {
    const { id } = req.params;

    const product = await productModel.findByPk(id);
    
    if (!product) {
        return next(new Error("لم يتم العثور على المنتج المطلوب"));
    }

    // حذف المنتج من قاعدة البيانات
    await product.destroy();
    
    return successResponse({ res });
});