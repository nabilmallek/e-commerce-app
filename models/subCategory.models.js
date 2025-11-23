import mongoose from "mongoose";


const subCategorySchema = new  mongoose.Schema({
    name:{
        type: String,
        required:["name is require"],
        trim: true,
        unique:["name must be unique"],
        minlength:[2,"too short name"],
        maxlength:[32,"too long name"]
    },
    slug:{
        type:String,
        lawercase:true
    },

    category:{
        type: mongoose.Schema.ObjectId,
        ref: "category",
        required:[true,"subCategory must be belong to parent category"]
    }

},{timestamps:true})



const subCategoryModel = new mongoose.model("subCategory",subCategorySchema)



export default subCategoryModel