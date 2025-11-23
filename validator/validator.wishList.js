import { check} from "express-validator";
import validatorMiddleware from "../middleware/validator.middleware.js";
import ProductModel from "../models/product.Models.js";


export function addProductToWishListValidation(){
    return [
        check("productId").isMongoId().withMessage("invalid id format").custom((val)=> ProductModel.findById(val).then((product)=>{
            if(!product){
                return Promise.reject(new Error("no product found"))
            }
        })),

        validatorMiddleware
    ]
   
}


export function removeFromWishListValidation(){
    return [
        check("productId").isMongoId().withMessage("invalid id format")
    ]
}