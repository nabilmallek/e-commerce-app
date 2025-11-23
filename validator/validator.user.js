import { check } from "express-validator";
import validatorMiddleware from "../middleware/validator.middleware.js";
import userModel from '../models/user.Models.js'
import bcrypt     from 'bcrypt'

export  function createUserValidation(){
    return [
        check("name").notEmpty().withMessage("name is required"),
        
        check("email").notEmpty().withMessage("email is required"). 
        isEmail().withMessage("invalid email adress").custom((val)=> userModel.findOne({email:val}).then((user)=>{
            if(user){
                return Promise.reject(new Error("user already exists"))
            }
        })),

        check("password").notEmpty().withMessage("password required"). 
        isLength({min:6}).withMessage("password must have at least 6 character"). 
        custom((password,{req})=>{
            if(password != req.body.passwordConfirm){
                throw new Error("passwordConfirm is incorrect")
            }
            return true
        }),

        check("passwordConfirm").notEmpty().withMessage("passwordConfirm required"),

        check("phone").optional().isMobilePhone(["ar-SA","ar-TN"]).withMessage("you must enter SA phone Or TN phone"),

        check("profileImage").optional(),

        check("role").optional(),

        validatorMiddleware


    ]
}

export function getUserValidation(){
    return [
        check("id").isMongoId().withMessage("invalid id"),

        validatorMiddleware
    ]
}

export function updateUserValidation(){
    return [
        check('id').isMongoId().withMessage('invalid id'),
        check("name").notEmpty().withMessage("name is required"),
        
        check("email").notEmpty().withMessage("email is required"). 
        isEmail().withMessage("invalid email adress").custom((val)=> userModel.findOne({email:val}).then((user)=>{
            if(user){
                return Promise.reject(new Error("user already exists"))
            }
        })),

        check("phone").optional().isMobilePhone(["ar-SA","ar-TN"]).withMessage("you must enter SA phone Or TN phone"),

        check("profileImage").optional(),

        check("role").optional(),


        validatorMiddleware
    ]
}

export  function changeUserPasswordValidation(){
    return [
        check("id").isMongoId().withMessage("invalid id format"),
        check("currentPassword").notEmpty().withMessage("you must enter current password"),
        check("passwordConfirm").notEmpty().withMessage("you must enter password confirmation"),
        check("password").notEmpty().withMessage("you must enter new password").custom(async(password,{req})=>{

            const user = await userModel.findById(req.params.id)
            const isCurrentPasswordValid = await bcrypt.compare(req.body.currentPassword,user.password)
            if(!isCurrentPasswordValid){
              throw new Error("incorrect currentPassword")
            }

            if(password != req.body.passwordConfirm){
                throw new Error("passworConfirm incorrect")
            }

            return true
        }),
        validatorMiddleware
    ]
   
}

export function deleteUserValidation(){
    return [
        check('id').isMongoId().withMessage('invalid id'),

        validatorMiddleware
    ]
}

export function updateLoggedUserValidation(){
    return [
       
        check("name").notEmpty().withMessage("name is required"),
        
        check("email").notEmpty().withMessage("email is required"). 
        isEmail().withMessage("invalid email adress").custom((val)=> userModel.findOne({email:val}).then((user)=>{
            if(user){
                return Promise.reject(new Error("user already exists"))
            }
        })),

        check("phone").optional().isMobilePhone(["ar-SA","ar-TN"]).withMessage("you must enter SA phone Or TN phone"),

        check("profileImage").optional(),

       


        validatorMiddleware
    ]
}