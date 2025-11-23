import express from 'express'
import * as reviewController from '../controllers/review.controllers.js'
import asyncHandler from 'express-async-handler'
import { authenticateUser,allowedTo } from '../middleware/auth.middleware.js'
import { createReviewValidation,getReviewValidation,updateReviewValidation,
    deleteReviewValidation
 } from '../validator/validator.review.js'

const router = express.Router({mergeParams:true})


router.post('/',authenticateUser,allowedTo("user"),reviewController.setProductIdAndUserIdToBody,createReviewValidation(),asyncHandler(reviewController.createReview))

router.get('/',asyncHandler(reviewController.getReviews))

router.get('/:id',getReviewValidation(),asyncHandler(reviewController.getReview))

router.put('/:id',authenticateUser,allowedTo("user"),updateReviewValidation(),asyncHandler(reviewController.updateReview))

router.delete('/:id',authenticateUser,allowedTo("user","admin"),deleteReviewValidation(),asyncHandler(reviewController.deleteReview))









export default router