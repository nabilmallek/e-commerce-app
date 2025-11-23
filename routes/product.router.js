import express from 'express'
import { createProductValidation ,getProductValidation,
    updateProductValidation,deleteProductValidation} from '../validator/validator.product.js'
import asyncHandler from 'express-async-handler'
import * as productController from '../controllers/product.controllers.js'
import { uploadProductImages,resizeProductImages } from '../controllers/product.controllers.js'
import { authenticateUser,allowedTo } from '../middleware/auth.middleware.js'
import reviewRouter from './review.routes.js'

const router = express.Router()

router.use('/:productId/reviews',reviewRouter)


router.post('/',authenticateUser,asyncHandler(allowedTo("admin")),uploadProductImages,asyncHandler( resizeProductImages),createProductValidation(),asyncHandler(productController.createProduct))

router.get('/', asyncHandler(productController.getProducts))

router.get('/:id',getProductValidation(),asyncHandler(productController.getProduct))

router.put('/:id',authenticateUser,asyncHandler(allowedTo("admin")),uploadProductImages,asyncHandler(resizeProductImages),updateProductValidation(),asyncHandler(productController.updateProduct))

router.delete('/:id',authenticateUser,asyncHandler(allowedTo("admin")),deleteProductValidation(),asyncHandler(productController.deleteProduct))








export default router