import express from 'express'
import * as couponController from '../controllers/coupon.controllers.js'
import asyncHandler from 'express-async-handler'
import { createCouponValidation,getCouponValidation,updateCouponValidation,
    deleteCouponValidation
 } from '../validator/validator.coupon.js'
import { authenticateUser,allowedTo } from '../middleware/auth.middleware.js'

const router = express.Router()







router.post('/',authenticateUser,asyncHandler(allowedTo("admin")),createCouponValidation(),asyncHandler(couponController.createCoupon ))

router.get('/',authenticateUser,asyncHandler(allowedTo("admin")) ,asyncHandler(couponController.getCoupons))

router.get('/:id',authenticateUser,asyncHandler(allowedTo("admin")),getCouponValidation(),asyncHandler(couponController.getCoupon))

router.put('/:id',authenticateUser,asyncHandler(allowedTo("admin")),updateCouponValidation(),asyncHandler(couponController.updateCoupon))

router.delete('/:id',authenticateUser,asyncHandler(allowedTo("admin")),deleteCouponValidation(),asyncHandler(couponController.deleteCoupon))


export default router