import mongoose from "mongoose";


const couponSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:[true,"coupon name is required"],
        unique:true
    },
    expire:{
        type:Date,
        required:[true,"coupon  expire time required"]
    },
    discount:{
        type:Number,
        required:[true,"coupon discount value required"]
    }
},{timestamps:true})


const couponModel = new mongoose.model("coupon", couponSchema)

export default couponModel