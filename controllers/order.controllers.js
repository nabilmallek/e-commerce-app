import orderModel from "../models/order.Models.js";
import cartModel from "../models/cart.Models.js";
import ProductModel from "../models/product.Models.js";
import apiFeature from "../utils/apiFeatures.js";
import Stripe from 'stripe'

// desc:  create order
// route: post/api/orders/cartId
// access: private/user

export async function createCashOrder(req,res){
  // app setting do by admin
    const taxPrice =0
  const shippingPrice = 0
  // get cart by cartId
    const cart = await cartModel.findById(req.params.cartId)

    if(!cart){
        return res.status(404).json({message:"no cart found"})
    }
  // get total price of product in the cart and check if coupon applied
 const cartPrice = cart.totalPriceAfterDiscount ? cart.totalPriceAfterDiscount:cart. totalPrice
 const totalOrederPrice = cartPrice + taxPrice + shippingPrice

 // create order
 const order = await orderModel.create({
    user:req.user._id,
    cartItems:cart.cartItems,
    totalOrederPrice
 })

 // after creating order must decrement product quantity and increment product sold

 if(order){
  const bulkOption = cart.cartItems.map((item) =>({
    updateOne:{
      filter:{_id:item.product},
      update:{$inc:{quintity:-item.quantity,sold:+item.quantity}}
    }
  }))
  await ProductModel.bulkWrite(bulkOption,{})

  // clear cart 

  await cartModel.findByIdAndDelete(req.params.cartId)
 }

 res.status(201).json({message:"order created",order})
}

// desc:  get all orders
// route: get/api/orders
// access: private/user/admin


export async function getAllOrders(req,res){
  const documentsCount = await orderModel.countDocuments()
    //build query
    const ApiFeature = new apiFeature(orderModel.find(),req.query).filter().sort().
    limitFields().search().paginate(documentsCount)
    
    
    
    // execute query
    const {mongooseQuery,paginationResult} = ApiFeature
    const orders = await mongooseQuery
    
    res.status(200).json({results:orders.length,paginationResult,data:orders})
}

// desc:  get spesific order
// route: get/api/orders/orderId
// access: private/user/admin

export async function getSpesificOrder(req,res){
  const {id} = req.params
    const order = await orderModel.findById(id)
    if(!order){
        res.status(404).json({message:'order not found'})
    }
    res.status(200).json({data:order})
}

// desc:  update order to paid
// route: put/api/orders/:id/pay
// access: private/admin

export async function updateOrderToPaid(req,res){

  const order = await orderModel.findById(req.params.id)
  if(!order){
    return res.status(404).json({message:"order not found"})
  }
   order.isPaid = true
   order.paidAt = Date.now()

   await order.save()

   res.status(201).json({message:"order updated",data:order})
}

// desc:  update order to deliverd
// route: put/api/orders/:id/deliver
// access: private/admin

export async function updateOrderToDeliver(req,res){

  const order = await orderModel.findById(req.params.id)
  if(!order){
    return res.status(404).json({message:"order not found"})
  }
   order.isDeliverd = true
   order.deliverdAt = Date.now()

   await order.save()

   res.status(201).json({message:"order updated",data:order})
}

// desc:  get checkout session from stripe and send it to user
// route: get/api/orders/checkoutSession/:cartId
// access: private/user

export  async function checkoutSession(req,res){
// app setting do by admin
    const taxPrice =0
  const shippingPrice = 0
  // get cart by cartId
    const cart = await cartModel.findById(req.params.cartId)

    if(!cart){
        return res.status(404).json({message:"no cart found"})
    }
  // get total price of product in the cart and check if coupon applied
 const cartPrice = cart.totalPriceAfterDiscount ? cart.totalPriceAfterDiscount:cart. totalPrice
 const totalOrederPrice = cartPrice + taxPrice + shippingPrice

  const stripe = new Stripe(process.env.STRIP_SECRET)
  const session = await stripe.checkout.sessions.create({
    line_items:[
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: req.user.name
          },
          unit_amount: totalOrederPrice * 100,
        },
        quantity: 1,
      }
    ],
    mode: 'payment',
    success_url: `${req.protocol}://${req.get('host')}/orders`,
    cancel_url: `${req.protocol}://${req.get('host')}/carts`,
    customer_email:req.user.email,
    client_reference_id:req.params.cartId
  })
 res.status(200).json({status:"success",session})
}
