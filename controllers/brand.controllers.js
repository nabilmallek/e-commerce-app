import BrandModel from "../models/brand.Models.js"
import slugify from "slugify"
import apiFeature from "../utils/apiFeatures.js"
import { uploadSingleImage } from "../middleware/upload-SingleImage.js"
import sharp from "sharp"
import { v4 as uuidv4 } from 'uuid'


/*const multerFilter = function(req,file,cb){
    if( file.mimetype == 'image/jpeg'){
            cb(null,true)
        }else{
            cb(new multer.MulterError('is not a picture'))
        }
    }

const multerStorage = multer.memoryStorage()

const upload = multer({storage:multerStorage,fileFilter :multerFilter})*/


 export const uploadBrandImage = uploadSingleImage('image')

export const resizeImage = async (req,res,next)=>{
  const filename = `brand-${uuidv4()}-${Date.now()}.jpeg`
 await sharp(req.file.buffer).
 resize(600,600).toFormat("jpeg").
 jpeg({quality:90}).
 toFile(`uploads/brands/${filename}`)

 req.body.image = filename

 next()

}




// desc:  create brand
// route: Create/api/brands
// access: private

export  async function  createBrand(req,res){
    
    if(req.body.name){
        req.body.slug = slugify(req.body.name)
    }
    
    const brand = await BrandModel.create(req.body)
    
    res.status(201).json({data:brand})
    
  
}

// desc: get all brands
// route:  Get/api/brands
// access : public
export async function getBrands(req,res){
  const documentsCount = await BrandModel.countDocuments()
    //build query
    const ApiFeature = new apiFeature(BrandModel.find(),req.query).filter().sort().
    limitFields().search().paginate(documentsCount)
    
    
    
    // execute query
    const {mongooseQuery,paginationResult} = ApiFeature
    const brands = await mongooseQuery
    
    res.status(200).json({results:brands.length,paginationResult,data:brands})
}

// desc: get specific brand
// route:  Get/api/brands/:id
// access : public
export async function getBrand(req,res){
    const {id} = req.params
    const brand = await BrandModel.findById(id)
    if(!brand){
        res.status(404).json({message:'brand not found'})
    }
    res.status(200).json({data:brand})
}

// desc: update specific brand
// route:  Update/api/brands/:id
// access : pravite

export async function updateBrand(req,res){
    const {id} = req.params
    if(req.body.name){
        req.body.slug = slugify(req.body.name)
    }
    const brand = await BrandModel.findOneAndUpdate({_id:id},req.body,{new:true})
       if(!brand){
        res.status(404).json({message:'brand not found'})
    }
    res.status(200).json({msg:'brand updated',brand})
}

// desc: delete specific brand
// route:  delete /api/brands/:id
// access : pravite

export async function deleteBrand(req,res){
    const {id} = req.params
    const brand = await BrandModel.findOneAndDelete({_id : id})

     if(!brand){
        res.status(404).json({message:'brand not found'})
    }
    res.status(204).json({message:'brand deleted'})
}
