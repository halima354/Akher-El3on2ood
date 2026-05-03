import { Router } from 'express'
import * as loginService from "./service/login.service.js"
const router = Router();
router.post("/login",
    loginService.login)

export default router