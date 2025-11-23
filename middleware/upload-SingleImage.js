import multer from "multer"



export const uploadSingleImage = (fileName)=>{

    const multerStorage = multer.memoryStorage()
    
    const multerFilter = function(req,file,cb){
        if( file.mimetype == 'image/jpeg'){
                cb(null,true)
            }else{
                cb(new multer.MulterError('is not a picture'))
            }
        }
    
    
    const upload = multer({storage:multerStorage,fileFilter:multerFilter})
    
    return upload.single(fileName)
}