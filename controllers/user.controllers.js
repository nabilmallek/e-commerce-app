import userModel from "../models/user.Models.js"
import slugify from "slugify"
import apiFeature from "../utils/apiFeatures.js"
import { uploadSingleImage } from "../middleware/upload-SingleImage.js"
import sharp from "sharp"
import { v4 as uuidv4 } from 'uuid'
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'



 export const uploadUserImage = uploadSingleImage('profileImage')

export const resizeImage = async (req,res,next)=>{
  const filename = `user-${uuidv4()}-${Date.now()}.jpeg`
  if(req.file){
  await sharp(req.file.buffer).
 resize(600,600).toFormat("jpeg").
 jpeg({quality:90}).
 toFile(`uploads/users/${filename}`)

 req.body.profileImage = filename
  }
 next()

}




// desc:  create user
// route: Create/api/users
// access: private/admin

export  async function  createUser(req,res){
    
    if(req.body.name){
        req.body.slug = slugify(req.body.name)
    }
    
    const user = await userModel.create(req.body)
    
    res.status(201).json({data:user})
    
  
}

// desc: get all users
// route:  Get/api/users
// access : private / admin
export async function getUsers(req,res){
  const documentsCount = await userModel.countDocuments()
    //build query
    const ApiFeature = new apiFeature(userModel.find(),req.query).filter().sort().
    limitFields().search().paginate(documentsCount)
    
    
    
    // execute query
    const {mongooseQuery,paginationResult} = ApiFeature
    const users = await mongooseQuery
    
    res.status(200).json({results:users.length,paginationResult,data:users})
}

// desc: get specific user
// route:  Get/api/users/:id
// access : private / admin
export async function getUser(req,res){
    const {id} = req.params
    const user = await userModel.findById(id)
    if(!user){
        res.status(404).json({message:'user not found'})
    }
    res.status(200).json({data:user})
}

// desc: update specific user
// route:  Update/api/users/:id
// access : private / admin

export async function updateUser(req,res){
    const {id} = req.params
    if(req.body.name){
        req.body.slug = slugify(req.body.name)
    }
    const user = await userModel.findOneAndUpdate({_id:id},{
        name:req.body.name,
        slug:req.body.slug,
        email:req.body.email,
        phone:req.body.phone,
        profileImage:req.body.profileImage,
        role:req.body.role
    },{new:true})
       if(!user){
        res.status(404).json({message:'user not found'})
    }
    res.status(200).json({msg:'user updated',user})
}

export async function changeUserPassword(req,res){
   const {id} = req.params
    const user = await userModel.findOneAndUpdate({_id:id},{
     password : await bcrypt.hash(req.body.password,10),
     passwordChangedAt:Date.now()

    },{new:true})

    if(!user){
        res.status(404).json({message:'user not found'})
    }
    res.status(200).json({msg:'user password updated',user})
}

// desc: delete specific user
// route:  delete /api/users/:id
// access : private / admin

export async function deleteUser(req,res){
    const {id} = req.params
    const user = await userModel.findOneAndDelete({_id : id})

     if(!user){
        res.status(404).json({message:'user not found'})
    }
    res.status(204).json({message:'user deleted'})
}

// desc: get my user data
// route:  delete /api/users/ getMe
// access : private / user

export function getLoggedUserData(req,res,next){
    req.params.id = req.user._id

    next()
}

export async function updateLoggedUserPassword(req,res){
     
    const user = await userModel.findOneAndUpdate(req.user._id,{
     password : await bcrypt.hash(req.body.password,10),
     passwordChangedAt:Date.now()

    },{new:true})
    console.log(user)
    if(!user){
        res.status(404).json({message:'user not found'})
    }

    const token = jwt.sign({userId:user._id},process.env.SEKRET_KEY,{expiresIn:process.env.EXPIRE_TIME})
    res.status(200).json({msg:'user password updated',user,token})
}

export async function updateLoggedUserData(req,res){
    if(req.user.name){
        req.user.slug = slugify(req.user.name)
    }

    const updateUser = await userModel.findOneAndUpdate(req.user._id,{
        name: req.body.name,
        email:req.body.email,
        phone:req.body.phone
    },{new:true})

    res.status(200).json({message:"user updated",updateUser})
}

export async function deactiveLoggedUser(req,res){
    await userModel.findOneAndUpdate(req.user._id,{active:false})

    res.status(204).json({message:"user deactivate"})
}