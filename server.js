import express from 'express'
import cors from 'cors'
import compression from 'compression'
import 'dotenv/config'
import morgan from 'morgan'
import path from 'path'
import { fileURLToPath } from 'url'
import CategoryRouter from './routes/category.routes.js'
import subCategoryRouter from './routes/subCategory.routes.js'
import brandRouter from './routes/brand.routes.js'
import productRouter from './routes/product.router.js'
import userRouter from './routes/user.routes.js'
import authRouter from './routes/auth.router.js'
import reviewRouter from './routes/review.routes.js'
import wishListRouter from './routes/wishList.router.js'
import addressesRouter from './routes/addresses.router.js'
import couponRouter from './routes/coupon.router.js'
import cartRouter from './routes/cart.router.js'
import orderRouter from './routes/order.router.js'
import dbConnection from './config/database.js'



dbConnection()

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const app = express()
// enable others domaine access your application
app.use(cors())

// compress all responses
app.use(compression())

app.use(express.json())

if(process.env.NODE_ENV === "development"){
    app.use(morgan('dev'))
    console.log(`mode:${process.env.NODE_ENV}`)
}
app.use('/categories',express.static(path.join(__dirname,'uploads/categories')))
app.use('/brands',express.static(path.join(__dirname,'uploads/brands')))
app.use('/products',express.static(path.join(__dirname,'uploads/products')))
app.use('/users',express.static(path.join(__dirname,'uploads/users')))


app.use('/api/categories',CategoryRouter)
app.use('/api/subCategories', subCategoryRouter)
app.use('/api/brands',brandRouter)
app.use('/api/products', productRouter)
app.use('/api/users',userRouter)
app.use('/api/auth',authRouter)
app.use('/api/reviews',reviewRouter)
app.use('/api/wishList',wishListRouter)
app.use('/api/addresses',addressesRouter)
app.use('/api/coupons',couponRouter)
app.use('/api/carts',cartRouter)
app.use('/api/orders',orderRouter)

app.use((req,res)=>{
    res.status(404).json({message:"not found"})
})
//Globale error handling middleware
app.use((err,req,res,next)=>{
   
    res.status(500).json({message:"something went wrong",errors:err.message})
    
})


const port = process.env.PORT || 8000
app.listen(port,()=>{
    console.log(`server running on port ${port}`)
})