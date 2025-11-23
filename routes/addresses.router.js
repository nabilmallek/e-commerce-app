import express from "express"
import * as addressesController from "../controllers/addresses.controllers.js"
import asyncHandler from "express-async-handler"
import { authenticateUser,allowedTo } from "../middleware/auth.middleware.js"



const router = express.Router()



router.post('/',authenticateUser,allowedTo("user"),asyncHandler(addressesController.addAddress))

router.delete('/:addressId',authenticateUser,allowedTo("user"),asyncHandler(addressesController.removeAddress))


router.get('/',authenticateUser,allowedTo("user"),asyncHandler(addressesController.getLoggedUserAddresses))


export default router