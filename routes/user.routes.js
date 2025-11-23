import express from 'express'
import * as userController from '../controllers/user.controllers.js'
import asyncHandler from 'express-async-handler'
import { uploadUserImage } from '../controllers/user.controllers.js'
import { resizeImage } from '../controllers/user.controllers.js'
import { createUserValidation,getUserValidation,updateUserValidation,
    deleteUserValidation,changeUserPasswordValidation,updateLoggedUserValidation } from '../validator/validator.user.js'
    import { authenticateUser,allowedTo } from '../middleware/auth.middleware.js'

const router = express.Router()





router.get('/getMe',authenticateUser,asyncHandler(userController.getLoggedUserData),asyncHandler(userController.getUser))

router.put('/updateMyPassword',authenticateUser,asyncHandler(userController.updateLoggedUserPassword))

router.put('/deactiveMe',authenticateUser,asyncHandler(userController.deactiveLoggedUser))

router.put('/updateMe',authenticateUser,updateLoggedUserValidation(),asyncHandler(userController.updateLoggedUserData))

router.post('/',authenticateUser,asyncHandler(asyncHandler(allowedTo("admin"))),uploadUserImage,asyncHandler( resizeImage),createUserValidation(),asyncHandler(userController.createUser))

router.get('/',authenticateUser,asyncHandler(asyncHandler(allowedTo("admin"))),asyncHandler(userController.getUsers))

router.get('/:id',authenticateUser,asyncHandler(asyncHandler(allowedTo("admin"))),getUserValidation(),asyncHandler(userController.getUser))

router.put('/:id',authenticateUser,asyncHandler(asyncHandler(allowedTo("admin"))),uploadUserImage,asyncHandler( resizeImage),updateUserValidation(),asyncHandler(userController.updateUser))

router.delete('/:id',authenticateUser,asyncHandler(asyncHandler(allowedTo("admin"))),deleteUserValidation(),asyncHandler(userController.deleteUser))

router.put('/changePassword/:id',authenticateUser,asyncHandler(asyncHandler(allowedTo("admin"))),changeUserPasswordValidation(),asyncHandler(userController.changeUserPassword))




export default router