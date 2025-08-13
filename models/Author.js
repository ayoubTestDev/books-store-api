const mongoose = require("mongoose")
const Joi = require("joi")

const authorSchema = new mongoose.Schema({
    firstname: {
        type : String,
        required : true,
        trim : true,
        minlength : 3,
        maxlength : 30
    },
    lastname: {
        type : String,
        required : true,
        trim : true,
        minlength : 3,
        maxlength : 30
    },
    nationality: {
        type : String,
        required : true,
        trim : true,
        minlength : 3,
        maxlength : 30
    },
    img : {
        type : String,
        default : "image-author.png"
    }
},
{
    timestamps: true
}
)

const Author = mongoose.model("Author", authorSchema)

// * Validate Create Author
function validateCreateAuthor(obj){
    const schema = Joi.object({
        firstname : Joi.string().trim().min(3).max(30).required(),
        lastname : Joi.string().trim().min(3).max(30).required(),
        nationality : Joi.string().trim().min(3).max(30).required()
    })

    return schema.validate(obj)
}

// * Validate Update Author
function validateUpdateAuthor(obj){
    const schema = Joi.object({
        firstname : Joi.string().trim().min(3).max(30),
        lastname : Joi.string().trim().min(3).max(30),
        nationality : Joi.string().trim().min(3).max(30)
    })

    return schema.validate(obj)
}

module.exports = {
    Author, validateCreateAuthor, validateUpdateAuthor
}
