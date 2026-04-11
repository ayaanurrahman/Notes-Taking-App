const mongoose = require("mongoose")

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },
        email:{
            type: String,
            required:true,
            unique:true,
            trim:true,
        },
        passwordHash:{
            type:String,
            required:true,   
        },
    },
    {timestamps: true}
)

const userModel = mongoose.model("User", userSchema )

module.exports = userModel