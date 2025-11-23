import express from 'express'
import * as BrandController from '../controllers/brand.controllers.js'
import asyncHandler from 'express-async-handler'
import { getBrandValidation,createBrandValidation,updateBrandValidation,deleteBrandValidation } from '../validator/validator.brand.js'
import { uploadBrandImage } from '../controllers/brand.controllers.js'
import { resizeImage } from '../controllers/brand.controllers.js'
import { authenticateUser,allowedTo } from '../middleware/auth.middleware.js'

const router = express.Router()







router.post('/',authenticateUser,asyncHandler(allowedTo("admin")),uploadBrandImage,asyncHandler( resizeImage),createBrandValidation(),asyncHandler( BrandController.createBrand))

router.get('/', asyncHandler(BrandController.getBrands))

router.get('/:id',getBrandValidation(),asyncHandler(BrandController.getBrand))

router.put('/:id',authenticateUser,asyncHandler(allowedTo("admin")),uploadBrandImage,asyncHandler( resizeImage),updateBrandValidation() ,asyncHandler(BrandController.updateBrand))

router.delete('/:id',authenticateUser,asyncHandler(allowedTo("admin")),deleteBrandValidation() ,asyncHandler(BrandController.deleteBrand))


export default router