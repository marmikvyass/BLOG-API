import express from "express";
import userMiddleware from "../middleware/User.middleware.js";
import Blog from "../model/Blog.model.js";

const router = express.Router()

router.post("/:slug", userMiddleware, async (req, res) => {
    const { slug } = req.params
    const { content } = req.body
    try {
        const findBlog = await Blog.findOne({ slug: slug.toLowerCase() }).populate("author", "name")
        if (!findBlog) {
            res.status(404).send({
                message: "Blog not found"
            })
        }
        else {
            findBlog.comments.push({
                content,
                user: req.user._id
            })
            await findBlog.save()
            await findBlog.populate("comments.user", "name");
            res.status(200).send({
                message: "Comment added successfully",
                blog: findBlog
            })
        }
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
})

router.get("/:slug", async (req, res) => {
    const { slug } = req.params
    try {
        const findBlog = await Blog.findOne({ slug: slug.toLowerCase() }).populate("author", "name").populate("comments.user", "name")
        if (!findBlog) {
            res.status(404).send({
                message: "BLog not found"
            })
        }
        else {
            res.status(200).send({
                message: "Blog fetched",
                findBlog
            })
        }
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
})

export default router