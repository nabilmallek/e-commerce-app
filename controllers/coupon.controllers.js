import couponModel from "../models/coupon.Models.js";
import apiFeature from "../utils/apiFeatures.js"


// desc:  create coupon
// route: Create/api/coupons
// access: private/ admin

export  async function  createCoupon(req,res){
    
    const coupon = await couponModel.create(req.body)
    
    res.status(201).json({data:coupon})
    
  
}

// desc: get all coupons
// route:  Get/api/coupons
// access : private/admin
export async function getCoupons(req,res){
  const documentsCount = await couponModel.countDocuments()
    //build query
    const ApiFeature = new apiFeature(couponModel.find(),req.query).filter().sort().
    limitFields().search().paginate(documentsCount)
    
    
    
    // execute query
    const {mongooseQuery,paginationResult} = ApiFeature
    const coupons = await mongooseQuery
    
    res.status(200).json({results:coupons.length,paginationResult,data:coupons})
}

// desc: get specific coupon
// route:  Get/api/coupons/:id
// access : private/ admin
export async function getCoupon(req,res){
    const {id} = req.params
    const coupon = await couponModel.findById(id)
    if(!coupon){
        res.status(404).json({message:'coupon not found'})
    }
    res.status(200).json({data:coupon})
}

// desc: update specific coupon
// route:  Update/api/coupons/:id
// access : pravite/admin

export async function updateCoupon(req,res){
    const {id} = req.params
    if(req.body.name){
        req.body.slug = slugify(req.body.name)
    }
    const coupon = await couponModel.findOneAndUpdate({_id:id},req.body,{new:true})
       if(!coupon){
        res.status(404).json({message:'coupon not found'})
    }
    res.status(200).json({msg:'coupon updated',coupon})
}

// desc: delete specific coupon
// route:  delete /api/coupons/:id
// access : pravite/ admin

export async function deleteCoupon(req,res){
    const {id} = req.params
    const coupon = await couponModel.findOneAndDelete({_id : id})

     if(!coupon){
        res.status(404).json({message:'coupon not found'})
    }
    res.status(204).json({message:'coupon deleted'})
}
