const router = require("router")

const {createAPost, getAPost, getAllPost, getbyqueryparams, editPost, deletePost}= require("../controllers/controllersForPost")
const adminMiddleware = require(".../middlewares/adminmiddleware")
const authMiddleware = require(".../middlewares/authmiddleware")

const postRouter= Router()

const login = async (req, res, next) =>{
    const user = req.user
    if (login){
        next()
    } else{
        res.status(401).json({message: "please login first"})
    }    
}

    

// Post routes
postRouter
    //post
    .post('/Post/create',authMiddleware, createAPost)
    //get
    .get('/Post/:id',authMiddleware, getAPost)
    .get('/Post/:id',authMiddleware, getAllPost)
    .get('/userByQuery',authMiddleware, getbyqueryparams)

    //put
    .put('/Post/update/:id', authMiddleware, editPost)

    //delete
    .delete('/Post/delete/:id',authMiddleware, adminMiddleware, deletePost)


    


module.exports =postRouter