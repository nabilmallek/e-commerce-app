import express from "express"
import { signupValidation ,loginValidation} from "../validator/validator.auth.js"
import * as authControoler from "../controllers/auth.controllers.js"
import asyncHandler from "express-async-handler"

const router = express.Router()



router.post('/signup',signupValidation(),asyncHandler(authControoler.signup))

router.post('/login',loginValidation(),asyncHandler(authControoler.login))

router.post('/forgotPassword',asyncHandler(authControoler.forgetPassword))

router.post('/verifyResetCode',asyncHandler(authControoler.verifyPasswordResetCode))

router.put('/resetPassword',asyncHandler(authControoler.resetPassword))


export default router