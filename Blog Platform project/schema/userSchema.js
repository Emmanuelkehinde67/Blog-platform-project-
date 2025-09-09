const mongoose= require("mongoose")


const userSchemas = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    gmail: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
        unique: true
    },
    role: {
        type: String,
        enum: ['user','admin'], default: 'user',
    }
},{timestamps: true})



const User = mongoose.model("user", userSchemas)
module.exports = User