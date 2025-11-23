import ProductModel from "../models/product.Models.js"
import slugify from "slugify"
import apiFeatures from "../utils/apiFeatures.js"
import apiFeature from "../utils/apiFeatures.js"
import multer from "multer"
import { v4 as uuidv4 } from 'uuid'
import sharp from "sharp"


  const multerStorage = multer.memoryStorage()
    
    const multerFilter = function(req,file,cb){
        if( file.mimetype == 'image/jpeg'){
                cb(null,true)
            }else{
                cb(new multer.MulterError('is not a picture'))
            }
        }
    
    
    const upload = multer({storage:multerStorage,fileFilter:multerFilter})


  export const uploadProductImages = upload.fields([{
   name:'imageCover',
   maxCount:1,
  },{
    name:'images' ,
    maxCount:5,
  }])

  export const resizeProductImages = async (req,res,next) =>{
   
    // image proccessing for imageCover
    if(req.files.imageCover){
        const imageCoverName = `product-${uuidv4()}-${Date.now()}-cover.jpeg `
    await sharp(req.files.imageCover[0].buffer).
 resize(2000,1333).
 toFormat('jpeg').
 jpeg({quality:90}).
 toFile(`uploads/products/${imageCoverName}`)

 req.body.imageCover = imageCoverName
    }

    // image proccessing for images
    if(req.files.images){

     req.body.images = []
  await Promise.all(
    req.files.images.map(async(img,index)=>{

 const imageFilesName = `product-${uuidv4()}-${Date.now()}-${index + 1}.jpeg `
await sharp(img.buffer).
 resize(2000,1333).
 toFormat('jpeg').
 jpeg({quality:90}).
 toFile(`uploads/products/${imageFilesName}`)

 req.body.images.push(imageFilesName)}) )
  
     next()  
  }
  console.log(req.body.imageCover)
  console.log(req.body.images)

}
    
// desc:  create product
// route: Create/api/products
// access: private

export  async function  createProduct(req,res){
  if(req.body.title){
    req.body.slug = slugify(req.body.title)
  }
    const product = await ProductModel.create(req.body)
    res.status(201).json({data:product})
    }

// desc: get all products
// route:  Get/api/products
// access : public
export async function getProducts(req,res){
   
    const documentsCount = await ProductModel.countDocuments()
    //build query
    const ApiFeature = new apiFeature(ProductModel.find(),req.query).filter().sort().
    limitFields().search("Product").paginate(documentsCount)
    
    
    
    // execute query
    const {mongooseQuery,paginationResult} = ApiFeature
    const products = await mongooseQuery
    
    res.status(200).json({results:products.length,paginationResult,data:products})
}

// desc: get specific product
// route:  Get/api/products/:id
// access : public
export async function getProduct(req,res){
    const {id} = req.params
    const product = await ProductModel.findById(id).populate('reviews')
    if(!product){
        res.status(404).json({message:'product not found'})
    }
    res.status(200).json({data:product})
}

// desc: update specific product
// route:  Update/api/products/:id
// access : pravite

export async function updateProduct(req,res){
    const {id} = req.params
    if(req.body.title){
    req.body.slug = slugify(req.body.title)
    }
    const product = await ProductModel.findOneAndUpdate({_id:id},req.body,{new:true})
       if(!product){
        res.status(404).json({message:'product not found'})
    }
    
    res.status(200).json({msg:'product updated',product})
}

// desc: delete specific product
// route:  delete /api/products/:id
// access : pravite

export async function deleteProduct(req,res){
    const {id} = req.params
    const product = await ProductModel.findOneAndDelete({_id : id})

     if(!product){
        res.status(404).json({message:'product not found'})
    }
    res.status(200).json({message:'product deleted'})
}
