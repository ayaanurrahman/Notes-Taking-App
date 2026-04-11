const express = require("express")
const router = express.Router()
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const userModel = require("../models/user.model")
const authMiddleware = require("../middleware/auth.middleware")

// POST : /api/auth/register: registering the user
router.post("/register", async(req,res) =>{
    try {

        // extracting data from req.body 
        const {username, email, password} = req.body

        // checking if all data is available
        if(!email ||!username || !password){
            return res.status(400).json({
                "message" :"All fields are required",
            })
        } 
        // checking if the user exists already 
        const userExists = await userModel.findOne({email})
        if(userExists) {
            return res.status(400).json({
                "message" : "User already registered"
            })
        }

        // hashing password 
        const passwordHash = await bcrypt.hash(password, 10)

        // creating the user 
        const newUser = await userModel.create({
            username, 
            email,
            passwordHash
        })

        res.status(201).json({
            "message": "User Registration successful"
        })
    } catch (error) {
        res.status(500).json({
            "message" : "Internal Server Error",
            error: error.message
        })
    }
})

// POST : /api/auth/login: logging in the user 
router.post("/login", async(req,res) =>{
    try {

        // extracting data from req.body 
        const {email, password} = req.body

        // checking if the data is missing
        if(!email || !password) {
            return res.status(400).json({
                "message" : "All fields are required"
            })
        }

        // checking if the user exits 
        const user = await userModel.findOne({email})
        if(!user) {
            return res.status(401).json({
                "message" : "User does not exists"
            })
        }

        // comparing the password 
        const passMatches = await bcrypt.compare(password, user.passwordHash )

        // checking if the password is correct 
        if(!passMatches) {
            return res.status(401).json({
                "message" : "Email or Password incorrect"
            })
        }

        // creating the jwt token 
        const token = jwt.sign(
            {userId : user._id},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )

        // storing the cookie 
        res.cookie('token', token, {httpOnly:true}) 

        // sending response 
        res.status(200).json({
            token, 
            user :{userId: user._id, username: user.username, email: user.email}
        })

    } catch (error) {
        res.status(500).json({
            "message" : "Internal Server Error"
        })
    }
}) 

// POST : /api/auth/logout : logging the user out 
router.post("/logout", (req,res)=>{
    res.clearCookie("token")
    res.status(200).json({
        "message" : "Logout successful"
    })
})

// GET : /api/auth/me : gets the data of user and checks if the user has the login credentials and cookies 
router.get("/me", authMiddleware ,async(req,res) =>{
    try {

        // finding the user by req.userId which has come due to the cookie due to the authMiddleware
        const user = await userModel.findById(req.userId).select("-passwordHash")

        // checking for the user 
        if(!user){
            return res.status(404).json({
                "message" : "User not found"
            })
        }
        res.status(200).json({user})

    } catch (error) {
        res.status(500).json({
            "message" : "Internal Server error", 
            error: error.message            
        })
    }
})

// exporting router 
module.exports = router