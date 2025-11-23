import { check } from "express-validator";
import validatorMiddleware from "../middleware/validator.middleware.js";

export function getCouponValidation(){

    return [
        check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
   }


export function createCouponValidation(){
    return [
        check("name").notEmpty().withMessage("name is required").
        isLength({min:3}).withMessage(" too short category name").
        isLength({max:30}).withMessage("too long category name"),
        check("expire").notEmpty().withMessage("expire time required"),
        check("discount").notEmpty().withMessage("discount value is required"),

    validatorMiddleware
    ]
}

export function updateCouponValidation(){
    return [
         check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
}

export function deleteCouponValidation(){
    return [
         check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
}