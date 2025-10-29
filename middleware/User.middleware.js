import jwt from "jsonwebtoken"
import User from "../model/User.model.js"

const userMiddleware = async(req,res,next)=>{
    try {
        const authHeader = req.headers.authorization
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).send({
                message : "Unauthorized"
            })
        }
        else{
            const token = authHeader.split(" ")[1]
            const decoded = jwt.verify(token, process.env.JWT_SECRET_TOKEN)
            const user = await User.findById(decoded._id)
            if(!user){
                res.status(401).json({
                    message : "Unautorized"
                })
            }
            req.user = user
            next()
        }
    } catch (error) {
        res.status(500).send({
            message : error.message
        })
    }
}

export default userMiddleware