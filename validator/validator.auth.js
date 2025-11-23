import { check } from "express-validator";
import userModel from "../models/user.Models.js";
import slugify from "slugify";
import validatorMiddleware from "../middleware/validator.middleware.js";

export function signupValidation(){

return [
    check("name").notEmpty().withMessage("name is required").custom((val,{req})=>{
      return  req.body.slug = slugify(val)
    }),

    check("email").notEmpty().withMessage("email is required").isEmail().withMessage("invalid email"). 
    custom((val)=> userModel.findOne({email:val}).then((user)=>{
        if(user){
            return Promise.reject(new Error("user already exists"))
        }
    })),

    check("password").notEmpty().withMessage("password is required"). 
    isLength({min:6}).withMessage("too short password").custom((password,{req})=>{
        if(password != req.body.passwordConfirm ){
            throw Error("passwordConfirm incorrect")
        }
        return true
    }),

    check("passwordConfirm").notEmpty().withMessage("passwordConfirm is required"),

    validatorMiddleware


]
}

export function loginValidation(){
    return [
   

    check("email").notEmpty().withMessage("email is required").
    isEmail().withMessage("invalid email"),

    check("password").notEmpty().withMessage("password is required"). 
    isLength({min:6}).withMessage("too short password"), 
    

   
    validatorMiddleware


]
}