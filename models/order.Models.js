import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user:{
        type:mongoose.Schema.ObjectId,
        ref:"user",
        required:[true,"order must belong a user"]
    },
    cartItems:[
        {
            product:{
            type:mongoose.Schema.ObjectId,
            ref:"product"
                    },
            quantity: Number,
            color:String,
            price:Number
       },
    ],
    taxPrice:{
        type:Number,
        default:0
    },
    shippingPrice:{
        type:Number,
        default:0
    },
    totalOrederPrice:Number,
    paymentMethode:{
        type:String,
        enum:["card","cash"],
        default:"cash"
    },
    isPaid:{
        type:Boolean,
        default:false
    },
    paidAt:Date,
    isDeliverd:{
        type:Boolean,
        default:false
    },
    deliverdAt:Date

},{timestamps:true})

orderSchema.pre(/^find/,function(next){
    this.populate({
        path:"user",
        select:"name _id email"
    }).populate({
        path:"cartItems.product",
        select:" title imageCover"
    })
    next()
})

const orderModel = new mongoose.model("order",orderSchema)

export default orderModel