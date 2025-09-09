const mongoose= require("mongoose")


const commentSchemas = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId, ref: 'User'
    },
    postId: {
        type: mongoose.Schema.Types.ObjectId, ref: 'Post'
    },
    text: {
        type: String,
        required: true,
        unique: true
     }
},{timestamps: true})



const Comment = mongoose.model("comment", commentSchemas)
module.exports = Comment