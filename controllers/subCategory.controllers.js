import { query } from "express-validator";
import subCategoryModel from "../models/subCategory.models.js";
import slugify from "slugify";
import apiFeature from "../utils/apiFeatures.js";

export function setCategoryIdToBody(req,res,next){
    if(!req.body.category) req.body.category = req.params.categoryId
    next()
}

export async function createSubCategory(req,res){
    
     
    const {name,category} = req.body
    
    const subCategory = await subCategoryModel.create({name,slug:slugify(name),category})

    res.status(201).json({subCategory})
}

export async function getSubCategories(req,res){
  

  let filterObject = {}
  if(req.params.categoryId) filterObject = {category:req.params.categoryId}
   
  const documentsCount = await subCategoryModel.countDocuments()
    //build query
    const ApiFeature = new apiFeature(subCategoryModel.find(filterObject),req.query).filter().sort().
    limitFields().search().paginate(documentsCount)
    
    
    
    // execute query
    const {mongooseQuery,paginationResult} = ApiFeature
    const subCategories = await mongooseQuery
    
 
    res.status(200).json({results:subCategories.length,paginationResult,data:subCategories})

}

export async function getSubCategory(req,res){
    const {id} = req.params
    const subCategory = await subCategoryModel.findById({_id:id})
    if(!subCategory){
        res.status(400).json({message: "subCategory not found"})
    }
    res.status(200).json({subCategory})
   
}

export async function updateSubCategory(req,res){
    const {id} = req.params
    const {name,category} = req.body
    const subcategory = await subCategoryModel.findOneAndUpdate({_id : id},{name,slug:slugify(name),category},{new:true})
    if(!subcategory){
        res.status(404).json({message:"subcategory not found"})
    }

    res.status(200).json({subcategory})

}

export async function deleteSubCategory(req,res){
    const {id} = req.params
    const subCategory = await subCategoryModel.findOneAndDelete({_id:id})
    if(!subCategory){
        res.status(404).json({message:"subcategory not found"})
    }

    res.status(200).json({message:"subCategory deleted"})
}