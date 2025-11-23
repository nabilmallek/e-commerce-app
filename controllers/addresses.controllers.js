import userModel from "../models/user.Models.js";




// desc : add address to user
// route : post/api/addresses
//access : private/user

export async function addAddress(req,res){
    // addToSet don't add an existance product
    const user = await userModel.findByIdAndUpdate(req.user._id,{
        $addToSet:{addresses:req.body}
    },
    {new:true}
)

res.status(200).json({message:" address added successfuly",data:user.addresses})
}


// desc : remove address from user
// route : delete/api/ addresses/:address
//access : private/user

export async function removeAddress(req,res){
    // pull remove an existance address
    const user = await userModel.findByIdAndUpdate(req.user._id,{
        $pull:{addresses:req.params.addressId}
    },
    {new:true}
)

res.status(200).json({message:" address removed successfuly",data:user.addAddress})
}


export async function getLoggedUserAddresses(req,res){

    const user = await userModel.findById(req.user._id).populate("addresses")

    res.status(200).json({result:user.addresses.length,data:user.addresses})
}