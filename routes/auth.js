const express = require("express")
const { regiter, login } = require("../controllers/authController")
const router = express.Router()


//  api/auth/register
router.post("/register", regiter)

//  api/auth/login
router.post("/login", login)


module.exports = router