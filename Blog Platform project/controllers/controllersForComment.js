const Comment= require("../schema/commentSchemas")
const Post= require("../schema/postSchemas")


//createAComment, getAComment, editComment, deleteComment

//Create a Comment
const createAComment = async (req, res) => {
    const{userId, postId, text}= req.body
    if(!userId || !postId || !text){
        res.status(400).json({message: "Type A Message"})
        return
    }
    try{
        const newComment = newComment(req.body)
        await newComment.save()
        res.status(200 ).json({message: "Comment created successfully"})

    } catch (error) {
        res.status(500).json(error)
    }
}


//Get a Comment
const getAComment = async (req, res) => {
   const {Id} = req.params
        try{
        const comment= await comment.findById(Id)
        res.status(200).json(comment)
    } catch (error){
        res.status(500).json(error)
    }
}

//Edit a Comment
const editComment = async (req, res) => {
    const{Id} = req.params

    const { username, gmail, password}= req.body
    
    
    try{
        const user = await user.findByIdAndUpdate
        update(Id, req.body)
        res.status(200).json({message: "Comment updated successfully"})
    } catch (error){
        res.status(500).json(error)
    }
 
}

//Delete a Comment
const deleteComment = async (req, res) => {
    const {Id} = req.params
   
    try{
        await comment.findByIdAndDelete(Id)
        res.status(200).json({message:"Comment successfully deleted"})
    } catch (error){
        res.status(500).json(error)
    }
}



module.exports = {
    createAComment, 
    getAComment, 
    editComment, 
    deleteComment
}





 