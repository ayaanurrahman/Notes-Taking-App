const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema (
    {
        title : {
            type : String,
            required: true, 
            trim:true,
        },
        description: {
            type: String,
            required:true,
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref : "User",
            required: true,
        },
    },
    {timestamps: true}
)

const notesModel = mongoose.model("notes" , noteSchema)


module.exports = notesModel