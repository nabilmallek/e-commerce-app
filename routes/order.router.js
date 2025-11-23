import express from "express"
import * as orderController from '../controllers/order.controllers.js'
import asyncHandler from 'express-async-handler'
import { authenticateUser,allowedTo } from "../middleware/auth.middleware.js"


const router = express.Router()


router.post('/:cartId',authenticateUser,allowedTo("user"),asyncHandler(orderController.createCashOrder))

router.get('/',authenticateUser,allowedTo("user","admin"),asyncHandler(orderController.getAllOrders))

router.get('/:id',authenticateUser,allowedTo("user","admin"),asyncHandler(orderController.getSpesificOrder))

router.put('/:id/pay',authenticateUser,allowedTo("admin"),asyncHandler(orderController.updateOrderToPaid))

router.put('/:id/deliver',authenticateUser,allowedTo("admin"),asyncHandler(orderController.updateOrderToDeliver))

router.get('/checkSession/:cartId',authenticateUser,allowedTo("user"),asyncHandler(orderController.checkoutSession))

export default router