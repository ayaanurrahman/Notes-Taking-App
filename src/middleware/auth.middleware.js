const jwt = require("jsonwebtoken")

const authMiddleware = (req,res,next) =>{
    try {
        // extracting the token from cookies 
        const token  = req.cookies.token
        
        // checking for the token 
        if(!token) {
            return res.status(401).json({
                "message" : "No user found. Login again"
            })
        }

        // decoding jwt key 
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        // storing userId in req 
        req.userId = decoded.userId

        // calling the next function 
        next()

    } catch (error) {
        return res.status(500).json({
            "message" : "Internal server error",
            "error" : error.message
        })
    }
}

module.exports = authMiddleware