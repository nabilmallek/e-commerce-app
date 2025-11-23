import mongoose from "mongoose"


const BrandSchema = new mongoose.Schema({
    name : {
        type:String,
        required:[true," brand name required"],
        unique:[true,"brand must be unique"],
        minlength:[3,"too short brand name"],
        maxlength:[30,"too long brand name"]
    },
    slug:{
        type:String,
        Lawercase:true
    },
    image:String,
},{timestamps:true})

// find one , find all , update
BrandSchema.post('init',(doc)=>{
    if(doc.image){
        const imageURL = `${process.env.BASE_URL}/brands/${doc.image}`
        doc.image = imageURL
    }
})

// create
BrandSchema.post('save',(doc)=>{
    if(doc.image){
        const imageURL = `${process.env.BASE_URL}/brands/${doc.image}`
        doc.image = imageURL
    }
})
const BrandModel = new mongoose.model("brand",BrandSchema)



export default BrandModel
