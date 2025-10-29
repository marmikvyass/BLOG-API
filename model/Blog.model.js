import mongoose from "mongoose";
import slugify from "slugify";

const blogSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true
    },
    content: {
        type: String,
        required: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    
    comments:
        [
            {
                content:
                {
                    type: String,
                    required: true
                },
                user: 
                { 
                    type: mongoose.Schema.Types.ObjectId, 
                    ref: "User" 
                }  
            },
        ]
})

blogSchema.pre("validate", function (next) {
    if (!this.slug && this.title) {
        this.slug = slugify(this.title, { lower: true, strict: true })
    }
    next()
})

const Blog = mongoose.model("Blog", blogSchema)

export default Blog