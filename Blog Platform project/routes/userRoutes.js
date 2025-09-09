const router = require("router")

const {createAUser, getAUser, getAllUser, getbyqueryparams, editUser, deleteUser}= require("../controllers/controllersForUser")
const { Router, application } = require("express")

const userRouter= Router()




// user routes
userRouter
    //post
    .post('/create', createAUser)

    //get
    .get('/user/:id', getAUser)
    .get('/users', getAllUser)
    .get('/userByQuery', getbyqueryparams)

    //put
    .put('/user/update/:id', editUser)

    //delete
    .delete('/user/delete/:id', deleteUser)


module.exports= userRouter