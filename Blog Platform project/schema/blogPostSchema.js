const mongoose= require("mongoose")
const { title } = require("process")


const postSchemas = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId, ref: 'user'
    },
    title: {
        type: String,
        required: true,
        unique: true
    },
    content: {
        type: Number,
        required: true,
        unique: true
    },
    tags: {
        type: String,
        required: false,
       
    },
},{timestamps: true})



const Post = mongoose.model("post", postSchemas)
module.exports = Post