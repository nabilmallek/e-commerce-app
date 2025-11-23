
import { check } from "express-validator";
import validatorMiddleware from "../middleware/validator.middleware.js";

export function getBrandValidation(){

    return [
        check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
   }


export function createBrandValidation(){
    return [
        check("name").notEmpty().withMessage("name is required").
        isLength({min:3}).withMessage(" too short category name").
        isLength({max:30}).withMessage("too long category name"),
        

    validatorMiddleware
    ]
}

export function updateBrandValidation(){
    return [
         check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
}

export function deleteBrandValidation(){
    return [
         check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
}