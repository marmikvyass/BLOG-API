import express from "express";
import User from "../model/User.model.js";
import jwt from "jsonwebtoken"
import bcrypt from "bcrypt"

const router = express.Router()

router.post("/signup", async (req, res) => {
    const { name, email, password } = req.body
    try {
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            res.status(400).json({
                message: "User already exist"
            })
        }
        else {
            const hashedPassword = await bcrypt.hash(password, 10)
            const newUser = new User({ name, email, password: hashedPassword })
            await newUser.save()
            const token = jwt.sign({_id : newUser._id, email }, process.env.JWT_SECRET_TOKEN, { expiresIn: "1d" })
            res.status(201).send({
                message: "Signed up successfully",
                token
            })
        }
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
})

router.post("/login", async (req, res) => {
    const { email, password } = req.body
    try {
        const existingUser = await User.findOne({ email })
        if (!existingUser) {
            res.status(401).send({
                message: "invalid credentials"
            })
        }
        else {
            const validate = await bcrypt.compare(password, existingUser.password)
            if (!validate) {
                res.status(401).send({
                    message: "Invalid credentials"
                })
            }
            else {
                const token = jwt.sign({_id : existingUser._id , email }, process.env.JWT_SECRET_TOKEN, { expiresIn: "1d" })
                res.status(200).send({
                    message: "Logged in successfull",
                    token
                })
            }
        }
    } catch (error) {
        res.status(500).send({
            message: error.message
        })
    }
})

export default router