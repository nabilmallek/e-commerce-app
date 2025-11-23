import { check } from "express-validator";
import validatorMiddleware from "../middleware/validator.middleware.js";
import CategoryModel from '../models/category.Models.js'
import subCategoryModel from "../models/subCategory.models.js";


export function createProductValidation(){
    return [
        check('title').notEmpty().withMessage('title is required').
        isLength({min:2}).withMessage('too short title').
        isLength({max:32}).withMessage('too long title'),

        check('description').notEmpty().withMessage('description required').
        isLength({min:20}).withMessage('too short description'),

        check('quintity').notEmpty().withMessage('quintity required'). 
        isNumeric().withMessage('quintity must be number'),

         check('sold').optional().isNumeric().withMessage('sold must be number'),
        
        check('price').notEmpty().withMessage('price is required'). 
        isNumeric().withMessage('price must be number'),

        check('priceAfterDiscount').optional().isNumeric().withMessage('price after discount must be number'). 
        isFloat().custom((value , {req})=>{
            if(req.body.price <= value){
                throw new Error('price must be greater than price after discount')
            }
            return true 
        }) ,

        check('colors').optional().isArray().withMessage('colors must be an arry of string'),

        check('imageCover').notEmpty().withMessage('image Cover is required'),

        check('images').optional().isArray().withMessage('images must be an array of string'),

        check('category').notEmpty().withMessage('product must belong to category').
        isMongoId().withMessage('invalid Id formate').custom((categoryId)=> CategoryModel.findById(categoryId).then((category)=>{
            if(!category){
                return Promise.reject(new Error(`No category for this Id:${categoryId}`))
            }
        })),

        check('subCategory').optional().isMongoId().withMessage('invalid id formate').custom((subCategoriesId)=>
        subCategoryModel.find({_id:{$exists:true,$in :subCategoriesId}}).then((result)=>{
            if(result.length < 1 || result.length != subCategoriesId.length){
                return Promise.reject(new Error("invalid subCategoriesId"))
            }

        })
    ).custom((val,{req})=> subCategoryModel.find({category:req.body.category}).then((subCategories)=>{
        const subCategoriesIdInDB = []
        subCategories.forEach((subCategory)=>{
            subCategoriesIdInDB.push(subCategory._id.toString())
        })
        const cheker = (target,arr)=> target.every(v => arr.includes(v))
        if(!cheker(val,subCategoriesIdInDB)){
            return Promise.reject(new Error("subCategories don't belong to category"))
        }
    })),

        check('brand').optional().isMongoId().withMessage('invalid id format'),

        check('ratingAvrage').optional().isNumeric().withMessage('rating avrage must be number'). 
        isLength({min:1}).withMessage('min avrage must be 1'). 
        isLength({max:5}).withMessage('max avrage must be 5'),

        check('ratingQuntity').optional().isNumeric().withMessage('rating quntity must be number'),

        validatorMiddleware

    ]
}

export function getProductValidation(){
    return [
        check('id').isMongoId().withMessage('invalid id'),

        validatorMiddleware
    ]
}

export function updateProductValidation(){
    return [
        check('id').isMongoId().withMessage('invalid id'),

        validatorMiddleware
    ]
}

export function deleteProductValidation(){
    return [
        check('id').isMongoId().withMessage('invalid id'),

        validatorMiddleware
    ]
}