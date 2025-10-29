import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv"
import blogRouter from "./Routes/Blog.routes.js";
import userRouter from "./Routes/User.routes.js";
import commentRouter from "./Routes/Comment.routes.js";
import cors from "cors"
const app = express()
dotenv.config()
app.use(express.json())
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("Database connected"))
.catch(()=>console.error("Database connection failed", error))

const PORT = process.env.PORT

 
app.get("/", (req,res)=>{
    res.send("Server started")
})

app.use("/userAuth", userRouter)
app.use("/blog", blogRouter)
app.use("/comment", commentRouter)

app.listen(PORT)