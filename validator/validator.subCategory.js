import { check} from "express-validator";
import validatorMiddleware from "../middleware/validator.middleware.js";


export function createSubCategoryValidation(){
    return [
        check("name").notEmpty().withMessage("name is required").
        isLength({min:2}).withMessage(" too short category name").
        isLength({max:32}).withMessage("too long category name"),
        check("category").notEmpty().withMessage("subCategory must belong to category").
        isMongoId().withMessage("invalid id"),

        validatorMiddleware
    ]
}

export function getSubCategoryValidation(){
    return [
        check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
}

export function updateSubCategoryValidation(){
    return [
        check("name").notEmpty().withMessage("name is required").
        isLength({min:2}).withMessage(" too short category name").
        isLength({max:32}).withMessage("too long category name"),
        check("id").isMongoId().withMessage("invalid id"),
        
        validatorMiddleware
    ]
}

export function deleteSubCategoryValidation(){
    return [
        check("id").isMongoId().withMessage("invalid id"),
        validatorMiddleware
    ]
}