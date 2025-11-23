import userModel from "../models/user.Models.js";




// desc : add product to wish list of user
// route : post/api/wishList
//access : private/user

export async function addProductToWishList(req,res){
    // addToSet don't add an existance product
    const user = await userModel.findByIdAndUpdate(req.user._id,{
        $addToSet:{wishList:req.body.productId}
    },
    {new:true}
)

res.status(200).json({message:"product added successfuly",wishList:user.wishList})
}


// desc : remove product from wish list of user
// route : delete/api/wishList/:productId
//access : private/user

export async function removeProductFromWishList(req,res){
    
    const user = await userModel.findByIdAndUpdate(req.user._id,{
        $pull:{wishList:req.params.productId}
    },
    {new:true}
)

res.status(200).json({message:"product removed successfuly",wishList:user.wishList})
}


export async function getLoggedUserWishList(req,res){

    const user = await userModel.findById(req.user._id).populate("wishList")

    res.status(200).json({result:user.wishList.length,data:user.wishList})
}