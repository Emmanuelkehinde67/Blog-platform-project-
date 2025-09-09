const router = require("router")

const {createAComment, getAComment, editComment, deleteComment}= require("../controllers/controllersForComment")
const authMiddleware = require(".../middlewares/authmiddleware")

const commentRouter= Router()

const login = async (req, res, next) =>{
    const user = req.user
    if (login){
        next()
    } else{
        res.status(401).json({message: "please login first"})
    }    
}


// Comment routes
commentRouter
    //post
    .post('/Comment/create',authMiddleware, createAComment)
    //get
    .get('/Comment/:id', getAComment)

    //put
    .put('/Comment/update/:id', authMiddleware, editComment)

    //delete
    .delete('/Comment/delete/:id', deleteComment)



module.exports =commentRouter