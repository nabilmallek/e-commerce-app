import express from 'express'
import * as subCategoryControllers from '../controllers/subCategory.controllers.js'
import asyncHandler from 'express-async-handler'
import { createSubCategoryValidation,getSubCategoryValidation,
updateSubCategoryValidation,deleteSubCategoryValidation } from '../validator/validator.subCategory.js'
 import { setCategoryIdToBody } from '../controllers/subCategory.controllers.js'
import { authenticateUser,allowedTo } from '../middleware/auth.middleware.js'

const router = express.Router({mergeParams:true})


router.post('/',authenticateUser,asyncHandler(allowedTo("admin")),setCategoryIdToBody,createSubCategoryValidation(),asyncHandler(subCategoryControllers.createSubCategory))

router.get('/',asyncHandler(subCategoryControllers.getSubCategories))

router.get('/:id',getSubCategoryValidation(),asyncHandler(subCategoryControllers.getSubCategory))

router.put('/:id',authenticateUser,asyncHandler(allowedTo("admin")),updateSubCategoryValidation(),asyncHandler(subCategoryControllers.updateSubCategory))

router.delete('/:id',authenticateUser,asyncHandler(allowedTo("admin")),deleteSubCategoryValidation(),asyncHandler(subCategoryControllers.deleteSubCategory))

export default router