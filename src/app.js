// requiring the constants
const express = require("express")
const app = express()
const cors = require("cors")
const authRoutes = require("./routes/auth.routes")
const notesRoutes = require("./routes/notes.routes")
const cookieParser = require("cookie-parser")
const path = require("path")
// using middleware to get data from json 
app.use(express.json())

// middleware to use the public file 
app.use(express.static("./public"))

// using cookie-parser for jwt auth middleware 
app.use(cookieParser())

// using cors to prevent cors error while connecting to the frontend 
// app.use(cors({ origin: 'http://localhost:5173', credentials: true, }))  


// using /api/auth/routes : login | register 
app.use("/api/auth",authRoutes)

// using /api/notes : post | get | delete | patch 
app.use("/api/notes",notesRoutes)


app.use("*name", (req,res) =>{
    res.sendFile(path.join(__dirname, "..", "/public/index.html"))
})

module.exports = app 