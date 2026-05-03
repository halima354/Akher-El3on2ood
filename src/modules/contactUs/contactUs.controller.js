import { Router } from 'express'
import * as contactUsService from "./service/contactUs.service.js"
const router = Router();
router.post("/",
    contactUsService.contactUs)

export default router