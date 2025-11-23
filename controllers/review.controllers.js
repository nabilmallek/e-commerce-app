import reviewModel from "../models/review.Models.js"
import apiFeature from "../utils/apiFeatures.js"



export function setProductIdAndUserIdToBody(req,res,next){
    if(!req.body.product) req.body.product = req.params.productId
    if(!req.body.user)  req.body.user = req.user._id

    next()
}



// desc:  create review
// route: Create/api/reviews
// access: private /user

export  async function  createReview(req,res){
    
     
    const review = await reviewModel.create(req.body)
    
    res.status(201).json({data:review})
    
  
}

// desc: get all reviews
// route:  Get/api/reviews
// access : public
export async function getReviews(req,res){

    let filterObj = {}
    if(req.params.productId) filterObj = {product :req.params.productId}
  const documentsCount = await reviewModel.countDocuments()
    //build query
    const ApiFeature = new apiFeature(reviewModel.find(filterObj),req.query).filter().sort().
    limitFields().search().paginate(documentsCount)
    
    
    
    // execute query
    const {mongooseQuery,paginationResult} = ApiFeature
    const reviews = await mongooseQuery
    
    res.status(200).json({results:reviews.length,paginationResult,data:reviews})
}

// desc: get specific review
// route:  Get/api/reviews/:id
// access : public
export async function getReview(req,res){
    const {id} = req.params
    const review = await reviewModel.findById(id)
    if(!review){
        res.status(404).json({message:'review not found'})
    }
    res.status(200).json({data:review})
}

// desc: update specific review
// route:  Update/api/reviews/:id
// access : pravite/user

export async function updateReview(req,res){
    const {id} = req.params
    
    const review = await reviewModel.findOneAndUpdate({_id:id},req.body,{new:true})
       if(!review){
        res.status(404).json({message:'review not found'})
    }

     review.save()
    res.status(200).json({msg:'review updated',review})
}

// desc: delete specific review
// route:  delete /api/reviews/:id
// access : pravite/user/admin

export async function deleteReview(req,res){
    const {id} = req.params
    const review = await reviewModel.findByIdAndDelete(id)

     if(!review){
        return res.status(404).json({message:'review not found'})
    }
    
    
    res.status(204).json({message:'review deleted'})
}
