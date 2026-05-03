import { Router } from "express";
import { validation } from "../../middleware/validation.middleware.js";
import { fileValidationTypes, uploadCloudFile } from "../../utils/multer/cloud.multer.js";
import * as categoryService from './services/category.service.js';
import * as validators from './services/category.validation.js';

const router = Router();

router.get("/getCategories", categoryService.getCategories);

router.get("/:categoryId",
    validation(validators.getCategory),
    categoryService.getCategory);

router.post("/",
    uploadCloudFile(fileValidationTypes.image).array('attachment', 2),
    validation(validators.createCategory),
    categoryService.createCategory);

router.patch("/:id",
    uploadCloudFile(fileValidationTypes.image).array('attachment', 2),
    validation(validators.updateCategory),
    categoryService.updateCategory);

router.delete("/:categoryId/deleteCategory",
    validation(validators.deleteCategory),
    categoryService.deleteCategory);

export default router;
