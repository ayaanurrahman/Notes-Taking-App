const mongoose = require("mongoose")

const connectToDatabase = () =>{
    mongoose.connect(process.env.MONGO_URI)
    .then(() =>{
        console.log("Connecting to database : successful")
    })
    .catch(()=>{
        console.log("Connection to database: failed")
    })
}

module.exports = connectToDatabase
