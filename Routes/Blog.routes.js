import Blog from "../model/Blog.model.js";
import express from "express";
import userMiddleware from "../middleware/User.middleware.js";

const router = express.Router()

router.post("/Blogs", userMiddleware, async(req,res)=>{
    const {title, content} =req.body
    try {
        if(!title || !content){
            res.json({
                message : "title and content input is required to post"
            })
        }
        else{
            const blog = new Blog({
                title, content,
                author : req.user._id
            })
            await blog.save()
            res.status(200).send({
                message : "Blog created successfully"
            })
        }
    } catch (error) {
        res.status(500).json({
            message : error.message
        })
    }
})

router.get("/Blogs", async(req,res)=>{
    try {
        const fetchBlog = await Blog.find().populate("author","name")
        res.status(200).send({
            message : "Here are you blogs",
            fetchBlog
        })
    } catch (error) {
        res.status(500).send({
            message : error.message
        })        
    }
})

router.get("/:slug", async(req,res)=>{
    const {slug} = req.params
    try {
        const fetchSlug = await Blog.findOne({slug : slug.toLowerCase()}).populate("author", "name")
        if(!fetchSlug){
            res.status(404).send({
                message : "Slug not found"
            })
        }
        else{
            res.status(200).send({
                message : "Found blog",
                fetchSlug
            })
        }
    } catch (error) {
        res.status(500).send({
            message : error.message
        })
    }
})

router.get("/blogg/:id", async(req,res)=>{
    const {id} = req.params
    
    try {
        const fetchUsingAuthor = await Blog.find({author : id}).populate("author", "name")
        if(fetchUsingAuthor.length === 0){
            res.status(404).send({
                message : "No blog found from this author"
            })
        }
        else{
            res.status(200).send({
                message : "Here are the blogs from this author",
                fetchUsingAuthor,
                
            })
        }
    } catch (error) {
        res.status(500).send({
            message : error.message
        })
    }
})

export default router