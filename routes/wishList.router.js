import express from "express"
import * as wishListController from "../controllers/wishList.controllers.js"
import asyncHandler from "express-async-handler"
import { authenticateUser,allowedTo } from "../middleware/auth.middleware.js"
import { addProductToWishListValidation,removeFromWishListValidation } from "../validator/validator.wishList.js"


const router = express.Router()



router.post('/',authenticateUser,allowedTo("user"),addProductToWishListValidation(),asyncHandler(wishListController.addProductToWishList))

router.delete('/:productId',authenticateUser,allowedTo("user"),removeFromWishListValidation(),asyncHandler(wishListController.removeProductFromWishList))


router.get('/',authenticateUser,allowedTo("user"),asyncHandler(wishListController.getLoggedUserWishList))


export default router