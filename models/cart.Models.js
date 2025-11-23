import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
    cartItems:[
        {
            product:{
                type:mongoose.Schema.ObjectId,
                ref:"product"
            },
            quantity:{
                type:Number,
                default:1
            },
            color:String,
            price:Number
        },
   ],
   totalPrice:Number,
   totalPriceAfterDiscount:Number,
   user:{
    type:mongoose.Schema.ObjectId,
    ref:"user"
   }
},{timestamps:true})

const cartModel = new mongoose.model("cart",cartSchema)

export default cartModel