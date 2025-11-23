import mongoose from "mongoose";


const SchemaProduct = new mongoose.Schema({
    title:{
        type:String,
        require:true,
        unique:true,
        minlength:2,
        maxlength:32

    },
    slug:{
        type:String,
        Lawercase:true
    },
    description:{
        type:String,
        require:true,
        minlength:20
    },
    quintity:{
        type:Number,
        require:true
    },
    sold:{
        type:Number,
        default:0
    },
    price:{
        type:Number,
        require:true
    },
    priceAfterDiscount:{
        type: Number
    },
    colors:[String],
    imageCover:{
        type:String,
        require:true
    },
    images:[String],
    category:{
        type:mongoose.Schema.ObjectId,
        ref: 'category',
        require:true
    },
    subCategory:[
    {
        type: mongoose.Schema.ObjectId,
        ref:'subCategory'
    } 
    ],
    brand:{
        type:mongoose.Schema.ObjectId,
        ref:'brand'
    },
    ratingAvrage:{
        type:Number,
        min:1,
        max:5
    },
    ratingQuintity:{
        type:Number,
        default:0
    }
},{timestamps:true,
    // to enable virtual populate
    toJSON: { virtuals: true }, 
  toObject: { virtuals: true }
})

// virtual to populate reviews

SchemaProduct.virtual("reviews",{
    ref:"review",
    foreignField:"product",
    localField:"_id"
})

// mongoose query middelweare

SchemaProduct.pre(/^find/,function(next){
    this.populate({
        path:"category",
        select:"name-_id"
    })
    next()
})

const setImageURL = (doc)=>{
    if(doc.imageCover){
        const imageURL = `${process.env.BASE_URL}/products/${doc.imageCover}`
        doc.imageCover = imageURL
    }

    if(doc.images){
      let imagesList = []
        doc.images.forEach((image)=>{
            const imageURL = `${process.env.BASE_URL}/products/${image}`
         imagesList.push(imageURL)
        
    })
     doc.images = imagesList
    }
        
}

// find one , find all , update
SchemaProduct.post('init',(doc)=>{
    setImageURL(doc)
})

// create
SchemaProduct.post('save',(doc)=>{
   setImageURL(doc)
})

const ProductModel = new mongoose.model('product',SchemaProduct)

export default ProductModel