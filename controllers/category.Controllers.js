import CategoryModel from "../models/category.Models.js"
import slugify from "slugify"
import apiFeature from "../utils/apiFeatures.js"
import { uploadSingleImage } from "../middleware/upload-SingleImage.js"
import { v4 as uuidv4 } from 'uuid'
import sharp from "sharp"

/*const multerStorage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads/categories")
    },
    filename:function(req,file,cb){
        
    const extFile = file.mimetype.split("/")[1]
    const filename = `category-${uuidv4()}-${Date.now()}-${extFile}`
    cb(null,filename)
    }
})*/

/*const multerStorage = multer.memoryStorage()

const multerFilter = function(req,file,cb){
    if( file.mimetype == 'image/jpeg'){
            cb(null,true)
        }else{
            cb(new multer.MulterError('is not a picture'))
        }
    }


const upload = multer({storage:multerStorage,fileFilter:multerFilter})*/

export const uploadCategoryImage = uploadSingleImage('image')

export const resizeImage = async (req,res,next)=>{

 const filename = `category-${uuidv4()}-${Date.now()}.jpeg `
    await sharp(req.file.buffer).
 resize(600,600).
 toFormat('jpeg').
 jpeg({quality:90}).
 toFile(`uploads/categories/${filename}`)

 req.body.image = filename

 next()
}

export  async function  createCategory(req,res){
    
    if(req.body.name){
        req.body.slug =slugify(req.body.name)
    }
    
    const category = await CategoryModel.create(req.body)
    
    res.status(201).json({data:category})
    
  
}

// desc: get all categories
// route:  Get/api/categories
// access : public
export async function getCatogories(req,res){
    const documentsCount = await CategoryModel.countDocuments()
    //build query
    const ApiFeature = new apiFeature(CategoryModel.find(),req.query).filter().sort().
    limitFields().search().paginate(documentsCount)
    
    
    
    // execute query
    const {mongooseQuery,paginationResult} = ApiFeature
    const categories = await mongooseQuery
    
    res.status(200).json({results:categories.length,paginationResult,data:categories})
}

// desc: get specific category
// route:  Get/api/categories/:id
// access : public
export async function getGategory(req,res){
    const {id} = req.params
    const category = await CategoryModel.findById(id)
    if(!category){
        res.status(404).json({message:'category not found'})
    }
    res.status(200).json({data:category})
}

// desc: update specific category
// route:  Update/api/categories/:id
// access : pravite

export async function updateCategory(req,res){
    const {id} = req.params
    if(req.body.name){
        req.body.slug = slugify(req.body.name)
    }
    const category = await CategoryModel.findOneAndUpdate({_id:id},req.body,{new:true})
       if(!category){
        res.status(404).json({message:'category not found'})
    }
    res.status(200).json({msg:'category updated',category})
}

// desc: delete specific category
// route:  delete /api/categories/:id
// access : pravite

export async function deleteCayegory(req,res){
    const {id} = req.params
    const category = await CategoryModel.findOneAndDelete({_id : id})

     if(!category){
        res.status(404).json({message:'category not found'})
    }
    res.status(204).json({message:'category deleted'})
}
