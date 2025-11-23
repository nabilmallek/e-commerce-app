import express from 'express'
import * as CartController from '../controllers/cart.controllers.js'
import asyncHandler from 'express-async-handler'
import { authenticateUser,allowedTo } from '../middleware/auth.middleware.js'

const router = express.Router()


router.post('/',authenticateUser,allowedTo("user"),asyncHandler(CartController.addProductToCart))

router.get('/',authenticateUser,allowedTo("user"),asyncHandler(CartController.getLoggedUserItems))

router.delete('/:itemId',authenticateUser,allowedTo("user"),asyncHandler(CartController.removeSpecificCartItem))

router.delete('/',authenticateUser,allowedTo("user"),asyncHandler(CartController.clearCart))

router.put('/applyCoupon',authenticateUser,allowedTo("user"),asyncHandler(CartController.applyCoupon))

router.put('/:itemId',authenticateUser,allowedTo("user"),asyncHandler(CartController.updateItemQuantityofCart))



export default router
