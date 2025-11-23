import {check} from 'express-validator'
import reviewModel from '../models/review.Models.js'
import validatorMiddleware from '../middleware/validator.middleware.js'

export function createReviewValidation(){
    return [
        check("title").optional(),
        check("ratings").notEmpty().withMessage("ratings value is required").isFloat({min:1,max:5}). 
        withMessage("ratings must be between 1 and 5"),
        check("user").isMongoId().withMessage("invalid id format"),
        check("product").isMongoId().withMessage("invalid id format").custom((val,{req})=>{
          return reviewModel.findOne({user:req.user._id,product:req.body.product}).then((review)=>{
            if(review){
                return Promise.reject(new Error("user already created a review before"))
            }
           })
        }),

        validatorMiddleware
    ]
}

export function getReviewValidation(){
    return [
        check("id").isMongoId().withMessage("invalid id format"),
        validatorMiddleware
    ]
}

export function updateReviewValidation(){
    return [
        check("id").isMongoId().withMessage("invalid id format")
        .custom((val,{req})=>{
          return reviewModel.findById(val).then((review)=>{
            if(!review){
                return Promise.reject(new Error("no review belong user"))
            }
            if(req.user._id.toString() != review.user._id.toString()){
                return Promise.reject(new Error("review don't belong logged user"))
            }
           })
        }),

        validatorMiddleware

    ]
}

export function deleteReviewValidation(){
    return [
        check("id").isMongoId().withMessage("invalid id format")
        .custom((val,{req})=>{
            if(req.user.role === "user"){
               return reviewModel.findById(val).then((review)=>{
            if(!review){
                return Promise.reject(new Error("no review belong user"))
            }
            if(req.user._id.toString() != review.user._id.toString()){
                return Promise.reject(new Error("review don't belong logged user"))
            }
           })
            }

            return true
          
        }),

        validatorMiddleware

    ]
}