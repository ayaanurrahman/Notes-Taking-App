// requiring the constants
const app = require("./src/app")
const port = 3000
const connectToDatabase = require("./src/config/database.config")

// requiring dotenv module to access .env file variables
require("dotenv").config()

// connecting to database  
connectToDatabase()

// listening to the server 
app.listen(port, () =>{
    console.log("server started on port: ", port)
})