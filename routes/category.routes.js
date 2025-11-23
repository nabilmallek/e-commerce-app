import express from 'express'
import * as CategoryController from '../controllers/category.Controllers.js'
import asyncHandler from 'express-async-handler'
import { getCategoryValidation,createCategoryValidation,updateCategoryValidation,deleteCategoryalidation } from '../validator/validator.category.js'
import subCategoryRouter from './subCategory.routes.js'
import  {uploadCategoryImage}  from '../controllers/category.Controllers.js'
import { resizeImage } from '../controllers/category.Controllers.js'
import { authenticateUser,allowedTo } from '../middleware/auth.middleware.js'

const router = express.Router()

router.use('/:categoryId/subcategories', subCategoryRouter)





router.post('/',authenticateUser,asyncHandler(allowedTo("admin")),uploadCategoryImage,asyncHandler(resizeImage),createCategoryValidation(),asyncHandler( CategoryController.createCategory))

router.get('/', asyncHandler(CategoryController.getCatogories))

router.get('/:id',getCategoryValidation(),asyncHandler(CategoryController.getGategory))

router.put('/:id',authenticateUser,asyncHandler(allowedTo("admin")),uploadCategoryImage,asyncHandler(resizeImage),updateCategoryValidation() ,asyncHandler(CategoryController.updateCategory))

router.delete('/:id',authenticateUser,asyncHandler(allowedTo("admin")),deleteCategoryalidation() ,asyncHandler(CategoryController.deleteCayegory))


export default router