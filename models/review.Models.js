import mongoose from "mongoose";
import ProductModel from "./product.Models.js";

const     ReviewSchema = new mongoose.Schema({
    title:String,
    ratings:{
        type:Number,
        min:[1,"rating must at least 1.0"],
        max:[5,"rating must be maximum 5.0"],
        required:[true,"ratings' review required"]
    },
    user:{
        type:mongoose.Schema.ObjectId,
        ref:"user",
        required:[true,"review must belong to user"]
    },
    // parent reference (one to many)
    product:{
        type:mongoose.Schema.ObjectId,
        ref:"product",
        required:[true,"review must belong to product"]
    }
},{timestamps:true})

ReviewSchema.pre(/^find/,function(next){
    this.populate({
        path:"user",
        select:"name"
    })
    next()
})

ReviewSchema.statics.calcRatingsAvrageAndQuintity = async function (productId){

const result =  await this.aggregate([
    {$match :{product : productId}},
    {$group:{_id:"product",
        ratingAvg:{$avg:"$ratings"},
        ratingQuint:{$sum : 1}}}
])
 
if(result.length > 0){
    await ProductModel.findByIdAndUpdate(productId,{
         ratingAvrage:result[0].ratingAvg,
          ratingQuintity:result[0].ratingQuint
    })
}else
{
      await ProductModel.findByIdAndUpdate(productId,{
         ratingAvrage: 0,
          ratingQuintity:0
})
}

}

ReviewSchema.post("save",async function(){
    await this.constructor.calcRatingsAvrageAndQuintity(this.product)
})

ReviewSchema.post('findOneAndDelete', async function (doc) {
  if (doc) {
    // Access the Model via the document's constructor (doc.constructor)
    // and pass the product ID (doc.product)
    await doc.constructor.calcRatingsAvrageAndQuintity(doc.product);
  } else {
    // If doc is null, no review was found/deleted. Handle if necessary.
    console.log('No review document found for recalculation.');
  }
});
const reviewModel = new mongoose.model("review",ReviewSchema)

export default reviewModel