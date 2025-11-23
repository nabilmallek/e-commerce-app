import mongoose from "mongoose";
import bcrypt from "bcrypt"

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        trim:true,
        required:[true,"name is required"]
    },
    slug:{
        type:String,
        Lowercase:true
    },
    email:{
        type:String,
        required:[true,"email is required"],
        unique:true,
        Lowercase:true
    },
    phone:String,
    profileImage:String,
    password:{
        type:String,
        required:[true,"password is required"],
        minLength:[6,"Too short password"]
    },
    passwordChangedAt:Date,
    passwordResetCode : String,
    passwordResetCodeExpires:Date,
    passwordResetCodeVerify:Boolean,
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    active:{
        type:Boolean,
        default: true
    },
  // child refernce (one to many)
    wishList:[{
        type:mongoose.Schema.ObjectId,
        ref:"product"
    }],
    addresses:[
        {
            id:{type:mongoose.Schema.Types.ObjectId},
            alias:String,
            details:String,
            phone:String,
            city:String,
            postalCode:String
        }
    ]

    
},{timestamps:true})

UserSchema.pre("save",async function(next){

    this.password = await bcrypt.hash(this.password,10)

    next()
})


const  userModel = new mongoose.model("user",UserSchema)


export default userModel