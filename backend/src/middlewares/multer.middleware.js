import multer from "multer";


const storage = multer.diskStorage({
    destination: function (req, res, cb){
        cb(null, 'public/tmp/')
    },
    filename: function (req, res, cb){
        const uniqueSuffix = Date.now() + '_' + Math.round(Math.random()*1E9)
        cb(null, file.originalname +'_'+ uniqueSuffix)

    }
})

export const upload = multer({storage,})