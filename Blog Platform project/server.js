const express = require('express')
const connectDb = require("./mongoDB/dbconnect")
const userRouter= require("./routes/userRoutes")
const authRouter= require("./routes/authRoutes")
const cookieparser = require("cookie-parser")
const commentRouter= require("./routes/commentRoutes")
const blogPostRouter= require("./routes/blogPostRoutes")


require("dotenv").config()
connectDb()

const app = express()
app.use('/api', userRoutes)
app.use('/api', authRoutes)
app.use('/api', blogPostRoutes)
app.use('/api', commentRoutes)


const port= process.env.PORT


//middleware
app.use(express.json())
app.use(express.urlencoded({extended}))
app.use(cookieparser())


app.listen(port, console.log('listening on port ${port}'))
