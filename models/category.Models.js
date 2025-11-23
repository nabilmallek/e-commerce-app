import mongoose from "mongoose"


const CategorySchema = new mongoose.Schema({
    name : {
        type:String,
        required:[true,"category required"],
        unique:[true,"category must be unique"],
        minlength:[3,"too short category name"],
        maxlength:[30,"too long category name"]
    },
    slug:{
        type:String,
        Lawercase:true
    },
    image: {
        type:String,
       
    }
},{timestamps:true})

// find one , find all , update
CategorySchema.post('init',(doc)=>{
    if(doc.image){
        const imageURL = `${process.env.BASE_URL}/categories/${doc.image}`
        doc.image = imageURL
    }
})

// create
CategorySchema.post('save',(doc)=>{
    if(doc.image){
        const imageURL = `${process.env.BASE_URL}/categories/${doc.image}`
        doc.image = imageURL
    }
})

const CategoryModel = new mongoose.model("category",CategorySchema)



export default CategoryModel
