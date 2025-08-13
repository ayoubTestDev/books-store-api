const express = require("express")
const router = express.Router()
const {User, validateUpdateUser} = require("./../models/User")
const asyncHandler = require("express-async-handler")
const bcrypt = require("bcryptjs")
const {verifyTokenAndAuthorization, verifyTokenAndAdmin} = require("./../middlewares/verifyToken")


/*
    * desc    :  Update user
    * route   :  /api/users/:id
    * method  :  PUT
    * access  :  private
*/ 
router.put("/:id", verifyTokenAndAuthorization, asyncHandler(async(req, res)=>{

    const {error} = validateUpdateUser(req.body)
    if(error){
        return res.status(400).json({message : error.details[0].message})
    }

    if(req.body.password){
        const salt = await bcrypt.genSalt(10)
        req.body.password = await bcrypt.hash(req.body.password, salt)
    }

    const user = await User.findByIdAndUpdate(
        req.params.id,
        {
            $set : {
                email: req.body.email,
                username: req.body.username,
                password: req.body.password
            }
        },
        {new: true}
    ).select("-password")

    res.status(200).json(user)
}))

/*
    * desc    :  Get all users
    * route   :  /api/users
    * method  :  GET
    * access  :  private (only admin)
*/
router.get("/", verifyTokenAndAdmin,asyncHandler(async (req, res)=>{
    const usersList = await User.find().select("-password")
    if(usersList){
        res.status(200).json(usersList)
    }else{
        res.status(404).json({message : "No user registred !"})
    }
}))

/*
    * desc    :  Get user by id
    * route   :  /api/users/:id
    * method  :  GET
    * access  :  private
*/
router.get("/:id", verifyTokenAndAuthorization,asyncHandler(async (req, res)=>{
    const user = await User.findById(req.params.id).select("-password")
    if(user){
        res.status(200).json(user)
    }else{
        res.status(404).json({message : "User not found !"})
    }
}))

/*
    * desc    :  Delete user by id
    * route   :  /api/users/:id
    * method  :  DELETE
    * access  :  private
*/
router.delete("/:id", verifyTokenAndAuthorization,asyncHandler(async (req, res)=>{
    const user = await User.findById(req.params.id).select("-password")
    if(user){
        await User.findByIdAndDelete(req.params.id)
        res.status(200).json({message : "User deleted.."})
    }else{
        res.status(404).json({message : "User not found !"})
    }
}))



module.exports = router