
import userModel from "../models/user.Models.js"
import jwt from 'jsonwebtoken'
import crypto   from "crypto"
import bcrypt from 'bcrypt'
import { sendEmail } from "../utils/sendEmail.js"


// desc : register user
// route : post /api/auth/signup
// access : public

export async function signup(req,res){
    const user = await userModel.create({
        name:req.body.name,
        email:req.body.email,
        password:req.body.password
    })

    const token = jwt.sign({userId:user._id},process.env.SEKRET_KEY,{expiresIn:process.env.EXPIRE_TIME})

    res.status(201).json({data:user,token})

}

// desc : login user
// route : post /api/auth/login
// access : public

export async function login(req,res){
    const user = await userModel.findOne({email:req.body.email})
    
    if(!user){
      return  res.status(401).json("incorrect eamil or password")
    }

    const isTruePassword = await bcrypt.compare(req.body.password,user.password)
    
    if(!isTruePassword){
         return  res.status(401).json("incorrect eamil or password")
    }
  
    const token = jwt.sign({userId:user._id},process.env.SEKRET_KEY,{expiresIn:process.env.EXPIRE_TIME})

   res.status(200).json({data:user,token})
    

  
}

// desc : forgot password
// route : post/auth/ forgotPassword
// access : public

export async function forgetPassword(req,res){
// get user by email
    const user = await userModel.findOne({email:req.body.email})
    if(!user){
        return res.status(404).json({message:"no user with this email"})
    }
    // generate dandom  code has 6 digits
const resetCode = Math.floor(100000 + Math.random() * 900000).toString()
// hashing resetCode
 const hashedResetCode = crypto
        .createHash('sha256')
        .update(resetCode)
        .digest('hex')

user.passwordResetCode = hashedResetCode
// expitation of code (10 min)
user.passwordResetCodeExpires = Date.now() + 10 * 60 * 1000
user.passwordResetCodeVerify = false

await user.save()

const message = `Hi ${user.name}.\n we received a request to reset password on your alissa e-commerce.\n
${resetCode}\n Enter this code to complete the reset.\n thanks `

try {
    await sendEmail({
    email:user.email,
    subject:"your password reset code (valid for 10 min)",
    message
})
} catch (error) {
    
    user.passwordResetCode = undefined
    user.passwordResetCodeExpires = undefined
    user.passwordResetCodeVerify = undefined

    await user.save()

    res.status(500).json({message:"error in sending email"})
}

res.status(200).json({status:"success",message:"reset code sent to email"})

}

// desc : verify resetCode
// route : post/api/auth/ verifyResetCode
// access : public

export async function verifyPasswordResetCode(req,res){

    console.log(req.body.resetCode)

     const hashedResetCode = crypto
        .createHash('sha256')
        .update(req.body.resetCode)
        .digest('hex');

    const user = await userModel.findOne({passwordResetCode:hashedResetCode,passwordResetCodeExpires:{$gt:Date.now()}})
       
    if(!user){
       return  res.status(404).json({message:"reset code invalid or expired"})
    }

     user.passwordResetCodeVerify = true
     await user.save()
  
     res.status(200).json({status:"success"})
}

// desc : reset password
// route : put/api/auth/ resertPassword
// access : public

export async function resetPassword(req,res){
    
    const user = await userModel.findOne({email:req.body.email})

    
    
  if(!user){
        return res.status(404).json({message:"user not found"})
    }
    
     
    if(!user.passwordResetCodeVerify){
        return res.status(400).json({message:"reset code not verify"})
    }

    user.password = req.body.newPassword
    user.passwordResetCode = undefined
    user.passwordResetCodeExpires = undefined
    user.passwordResetCodeVerify = undefined

    await user.save()

    const token = jwt.sign({userId:user._id},process.env.SEKRET_KEY,{expiresIn:process.env.EXPIRE_TIME})

    res.status(200).json({message:"reset password success",token})
}

