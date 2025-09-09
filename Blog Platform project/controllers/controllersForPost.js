const Post= require("../schema/postSchemas")


//createAPost, getAPost, getAllPost, editPost, deletePost

//Create a Post
const createAPost = async (req, res) => {
    const{title, content, tags, size}= req.body
    if(!title || !content || !tags || !size){
        res.status(400).json({message: "please fill all fields"})
        return
    }
    try{
        const newProduct = newProduct(req.body)
        await newProduct.save()
        res.status(200 ).json({message: "new Product created successfully"})

    } catch (error) {
        res.status(500).json(error)
    }
}

//Get all Post
const getAllPost = async (req, res) => {
    
        try{
        const post= await post.find({post})
        res.status(200).json(posts)
    } catch (error){
        res.status(500).json(error)
    }
}

//Get a Post
const getAPost = async (req, res) => {
   const {Id} = req.params
        try{
        const post= await post.findById(Id)
        res.status(200).json(post)
    } catch (error){
        res.status(500).json(error)
    }
}

//Get by query params
const getbyqueryparams = async (req, res) => {
    const{title, content}= req.query
    const filter = {}
    if (title) filter.title = title
    if (content) filter.content = content

    try{
        const post = await post.find(filter)
        res.status(200).json(post)
    }catch (error){
        res.status(500).json(error)
    }

}


//Edit a Post
const editPost = async (req, res) => {
    const{Id} = req.params

    const {title, content, tags}= req.body
    
    
    try{
        const post = await post.findByIdAndUpdate
        update(Id, req.body)
        res.status(200).json({message: "Post updated successfully"})
    } catch (error){
        res.status(500).json(error)
    }
 
}

//Delete a Post
const deletePost = async (req, res) => {
    const {Id} = req.params
   
    try{
        await user.findByIdAndDelete(Id)
        res.status(200).json({message:"Post successfully deleted"})
    } catch (error){
        res.status(500).json(error)
    }
}



module.exports = {
    createAPost, 
    getAPost, 
    getAllPost, 
    getbyqueryparams,
    editPost, 
    deletePost
}





 