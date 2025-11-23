
import { check } from "express-validator";
import validatorMiddleware from "../middleware/validator.middleware.js";

export function getCategoryValidation(){

    return [
        check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
   }


export function createCategoryValidation(){
    return [
        check("name").notEmpty().withMessage("name is required").
        isLength({min:3}).withMessage(" too short category name").
        isLength({max:30}).withMessage("too long category name"),

    validatorMiddleware
    ]
}

export function updateCategoryValidation(){
    return [
         check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
}

export function deleteCategoryalidation(){
    return [
         check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
}