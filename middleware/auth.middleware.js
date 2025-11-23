import jwt from "jsonwebtoken"
import userModel from "../models/user.Models.js"


export async  function authenticateUser(req,res,next){
   // 1- check token
    let token
    if(req.headers.authorization && req.headers.authorization.startsWith("Bearer")){
         token = req.headers.authorization.split(" ")[1]
    }

   if(!token){
    return res.status(401).json({message:"you're not login ,please login to access the route"})
   }
// 2- verify token
   const decoded = jwt.verify(token,process.env.SEKRET_KEY)

// 3- check if token belong current user
   const currentUser = await userModel.findById(decoded.userId)

   if(!currentUser){
     return res.status(401).json({message:" no user belong this token"})
   }

   // 4- check if password changed after token created (error)
   if(currentUser.passwordChangedAt){
    const passToTimeStamp = parseInt(currentUser.passwordChangedAt.getTime()/ 1000,10)

    if(passToTimeStamp > decoded.iat){
        return res.status(401).json({message:"user recently change his password,please login agin"})
    }
   }

   req.user = currentUser

   next()
}


export const allowedTo =(...roles)=> (req,res,next)=>{
   if(!roles.includes(req.user.role)){
      return res.status(403).json({message:"you're can not access this route"})
   }
   next()
}


   
