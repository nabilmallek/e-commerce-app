import cartModel from "../models/cart.Models.js";
import ProductModel from "../models/product.Models.js";
import couponModel from "../models/coupon.Models.js";

const calculateTotalPrice = (cart) =>{
  let totalOfPrice = 0
   cart.cartItems.forEach((item) => {
    totalOfPrice += item.quantity * item.price
   })
   cart.totalPrice = totalOfPrice
   cart.totalPriceAfterDiscount = undefined
  return  totalOfPrice
}

// desc : add product to cart
// route : post/api/ carts
//access : private/user

export async function addProductToCart(req,res){

    const {productId,color} = req.body
    const product = await ProductModel.findById(productId)
    let cart = await cartModel.findOne({user:req.user._id})

    if(!cart){
        cart = await cartModel.create({
            user:req.user._id,
            cartItems:[{product:productId,color,price: product.price}]

        })
    }else{
        // if product exist must change the quantity
      const productIndex = cart.cartItems.findIndex((item) => item.product.toString() === productId && item.color === color
       )
       
       if(productIndex > -1){
        cart.cartItems[productIndex].quantity += 1
       }else{
         cart.cartItems.push({product:productId,color,price: product.price})
       }
    }
     calculateTotalPrice(cart)
     
    await cart.save()

    res.status(200).json({message:"success",data:cart})
}

// desc : get logged user item
// route : post/api/ carts
//access : private/user

export async function getLoggedUserItems(req,res){
    const cart = await cartModel.findOne({user:req.user._id})

    if(!cart){
        return res.status(404).json({message:"no cart found"})
    }

    res.status(200).json({message:"success",numberOfItems:cart.cartItems.length,data:cart})
}

// desc : remove specific item
// route : delete/api/ carts/ :itemId
//access : private/user

export async function removeSpecificCartItem(req,res){
    const cart = await cartModel.findOneAndUpdate({user:req.user._id},{
        $pull:{cartItems:{_id:req.params.itemId}}
    },{new:true})
 calculateTotalPrice(cart)
 
  await cart.save()
   res.status(200).json({message:"success",numberOfItems:cart.cartItems.length,data:cart})
}

// desc : remove all item' cart
// route : delete/api/ carts/ 
//access : private/user

export async function clearCart(req,res){
    await cartModel.findOneAndDelete({user:req.user._id})
    res.status(204).json({message:"cart cleared"})
}

// desc : update quantity item of cart
// route : put/api/ carts/ :itemId
//access : private/user

export async function updateItemQuantityofCart(req,res){
    const {quantity} = req.body
    const cart = await cartModel.findOne({user:req.user._id})

    if(!cart){
        return res.status(404).json({message:"no cart found"})
    }

   const indexItem = cart.cartItems.findIndex((item) => item._id.toString() == req.params.itemId)
    
   if(indexItem > -1){
    cart.cartItems[indexItem].quantity = quantity
   }else{
    return res.status(404).json({message:"no item found"})
   }

   calculateTotalPrice(cart)
   await cart.save()

   res.status(200).json({message:"success",numberOfItems:cart.cartItems.length,data:cart})
}

// desc : apply coupon on shopping cart
// route : put/api/ carts/ applyCoupon
//access : private/user


export async function applyCoupon(req,res){
    const coupon = await couponModel.findOne({name:req.body.couponName,expire:{$gt:Date.now()}})

    if(!coupon){
        return res.status(404).json({message:"coupon invalid or expired"})
    }

    const cart = await cartModel.findOne({user:req.user._id})
    if(!cart){
        return res.status(404).json({message:"no cart found"})
    }

    const totalPrice = cart.totalPrice

    const totalPriceAfterTheDiscount = ( totalPrice - ((totalPrice * coupon.discount) / 100)).toFixed(2)

    cart.totalPriceAfterDiscount = totalPriceAfterTheDiscount

    await cart.save()

     res.status(200).json({message:"success",numberOfItems:cart.cartItems.length,data:cart})

}
