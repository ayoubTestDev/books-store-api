const mongoose = require("mongoose")
const Joi = require("joi")

const bookSchema = new mongoose.Schema({
    name : {
        type : String,
        required :true,
        trim: true,
        minlength : 5,
        maxlength : 50
    },
    description : {
        type : String,
        required :true,
        trim: true,
        minlength : 5
    },
    author : {
        type : mongoose.Schema.Types.ObjectId,
        required :true,
        ref: "Author"
    },
    price : {
        type : String,
        required :true,
        trim: true,
        minlength : 0
    },
    cover : {
        type : String,
        default : "image-cover.png"
    }
})

const Book = mongoose.model("Book", bookSchema)

// Validate create book
function validateCreateBook(obj){
    const schema = Joi.object({
        name : Joi.string().trim().min(5).max(30).required(),
        author : Joi.string().trim().min(5).max(30).required(),
        description : Joi.string().trim().min(5).max(100).required(),
        price : Joi.number().min(0).required()
    })

    return schema.validate(obj)
}

// Validate update book
function validateUpdateBook(obj){
    const schema = Joi.object({
        name : Joi.string().trim().min(5).max(30),
        author : Joi.string().trim().min(5).max(30),
        description : Joi.string().trim().min(5).max(30),
        price : Joi.number().min(0)
    })

    return schema.validate(obj)
}

module.exports = {
    Book, validateCreateBook, validateUpdateBook
}