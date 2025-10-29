import React from 'react'
import axios from "axios"
import { useState } from 'react'
import { toast } from 'react-toastify'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function Blog() {
    const navigate = useNavigate()
    const [title, setTitle] = useState("")
    const [content, setContent] = useState("")
    const [blogs, setBlogs] = useState([])
    const [slug, setSlug] = useState("")
    const [comment, setComment] = useState("")

    const onTitleChange = (e) => setTitle(e.target.value)
    const onContentChange = (e) => setContent(e.target.value)
    const onSlugChange = (e) => setSlug(e.target.value)
    const onCommentChange = (e) => setComment(e.target.value)

    const onBlogDisplay = async () => {
        try {
            const res = await axios.get("http://localhost:2212/blog/Blogs")
            setBlogs(res.data.fetchBlog)
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }

    const onBlogFetch = async () => {
        try {
            const res = await axios.get(`http://localhost:2212/blog/${slug}`)
            const blog = res.data.fetchSlug
            if (blog) {
                setBlogs([blog])
                toast.success("Blog found")
            }
            else {
                toast.info("No blogs found")
            }
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }
    const onBlogSubmit = async (e) => {
        e.preventDefault()
        try {
            const token = localStorage.getItem("token")
            const res = await axios.post("http://localhost:2212/blog/Blogs", { title, content }, { headers: { Authorization: `Bearer ${token}` } })
            toast.success(res.data.message)
            onBlogDisplay();
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }

    const onCommentSubmit = async (e) => {
        e.preventDefault()
        try {
            const token = localStorage.getItem("token")
            const res = await axios.post(`http://localhost:2212/comment/${slug}`, { content: comment }, { headers: { Authorization: `Bearer ${token}` } })
            if (res.data.blog) {
                toast.success("Comment added")
                onBlogFetch(slug)
            }
            else {
                toast.error("No blog found")
            }
        } catch (error) {
            toast.error(error.response?.data?.message)
        }
    }
    const token = localStorage.getItem("token");
    const onLogoutClick = () => {
        const token = localStorage.removeItem("token")
        toast.success("Logged out successfully")
        navigate("/login")
    }
    useEffect(() => {
        onBlogDisplay()
    }, [])
    return (

        <>
            {
                !token ? (
                    <>
                    <p className='text-white'>No Token found, please login or signup</p>
                    <button className='bg-white' onClick={()=>navigate("/login")}>Login</button>
                    </>
                    
                ) : (
                    <>
                        <h1 className='text-white text-4xl text-center font-bold mt-10'>Blog</h1>
                        <div className='text-center'>
                            <button onClick={onLogoutClick} className='bg-gray-400 w-35 h-10 rounded-3xl font-semibold hover:font-bold hover:scale-105 transition-all duration-200 cursor-pointer mt-5'>Logout</button>
                            <form onSubmit={onBlogSubmit} className='flex flex-col gap-5 items-center mt-10'>
                                <input type="text" onChange={onTitleChange} value={title} placeholder='Enter title ' className='bg-white text-black w-130 h-10 rounded-2xl px-5 text-lg font-semibold' />
                                <input type="text" onChange={onContentChange} value={content} placeholder='Enter content' className='bg-white text-black w-130 h-10 rounded-2xl px-5 text-lg font-semibold' />
                                <input type="text" onChange={onSlugChange} value={slug} placeholder='Enter Slug eg : {my-blog}' className='bg-white text-black w-130 h-10 rounded-2xl px-5 text-lg font-semibold' />
                                <button type='submit' className='bg-gray-400 w-35 h-10 rounded-3xl font-semibold hover:font-bold hover:scale-105 transition-all duration-200 cursor-pointer'>
                                    Add blog
                                </button>
                            </form>
                            <button type='submit' onClick={() => onBlogFetch()} className='bg-gray-400 mt-5 w-35 h-10 rounded-3xl font-semibold hover:font-bold hover:scale-105 transition-all duration-200 cursor-pointer'>
                                Search blog
                            </button>
                            <h2 className='text-white text-2xl text-center font-bold mt-10'>All Blogs</h2>
                            <div className='displayBlogs flex flex-col gap-5 items-center' >
                                {
                                    blogs.length === 0 ? (
                                        <p className='text-white text-xl text-center font-bold'>No blogs found</p>
                                    ) : (
                                        blogs.map((blog) => (
                                            <div key={blog._id}>
                                                <h3 className='text-white'>{blog.title}</h3>
                                                <p className='text-white'>{blog.content}</p>
                                                <p className='text-white' >Author : {blog.author?.name || "unknown"}</p>
                                                {
                                                    blog.comments?.map((c) => (
                                                        <>
                                                            <div className='flex justify-center'>
                                                                <label className='text-white'>comment : </label>
                                                                <p className='text-white' key={c._id}> : {c.content}</p>
                                                            </div>
                                                        </>
                                                    ))
                                                }
                                                <form onSubmit={onCommentSubmit}>
                                                    <input type="text" placeholder='Enter comment' onChange={onCommentChange} className='bg-white text-black w-100 h-7 rounded-l-md px-2 text-md font-semibold' />
                                                    <button type='submit' className='bg-gray-400 w-30 h-7 rounded-r-md font-semibold hover:font-bold transition-all duration-200 cursor-pointer'>
                                                        Comment
                                                    </button>
                                                </form>
                                            </div>
                                        ))
                                    )
                                }
                            </div>
                        </div>
                    </>
                )
            }

        </>
    )
}

export default Blog