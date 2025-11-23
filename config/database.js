import mongoose from "mongoose"


 function  dbConnection(){
   mongoose.connect(process.env.DB_URI).then(()=>{
    console.log(`database connected `)
}).catch((e)=>{
    console.log(`database error ${e}`)
})
}


export default dbConnection



