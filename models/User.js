const mongoose = require("mongoose")
const Joi =require("joi")
const pwdComplexity = require ("joi-password-complexity")

const userSchema = new mongoose.Schema({
    email : {
        type : String,
        unique :true,
        trim: true,
        required: true,
        minlength : 5,
        maxlength :30
    },
    username : {
        type : String,
        trim: true,
        required: true,
        minlength : 2,
        maxlength :30
    },
    password : {
        type : String,
        trim: true,
        required: true,
        minlength : 8
    },
    isAdmin : {
        type : Boolean,
        default : false
    }},
    {
        timestamps :true
    }
)

const User = mongoose.model("User", userSchema)

// Validate register user
function validateRegisterUser(obj){
    const schema = Joi.object({
        email : Joi.string().trim().min(5).max(30).required().email(),
        username : Joi.string().trim().min(2).max(30).required(),
        password : pwdComplexity.required(),
    })

    return schema.validate(obj)
}

// Validate login user
function validateLoginUser(obj){
    const schema = Joi.object({
        email : Joi.string().trim().min(5).max(30).required().email(),
        password : Joi.string().trim().min(8).required()
    })

    return schema.validate(obj)
}

// Validate update user
function validateUpdateUser(obj){
    const schema = Joi.object({
        email : Joi.string().trim().min(5).max(30).email(),
        username : Joi.string().trim().min(2).max(30),
        password : pwdComplexity.string()
    })

    return schema.validate(obj)
}

// Validate change pwd
function validateChangePassword(obj) {
  const schema = Joi.object({
    password: Joi.string().trim().min(8).required(),
  });
  return schema.validate(obj);
}


module.exports = {
    User,
    validateRegisterUser,
    validateLoginUser,
    validateUpdateUser,
    validateChangePassword
}