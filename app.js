const express = require("express")
const {looger} = require("./middlewares/looger")
const {notFound, errorHandler} = require("./middlewares/errors")
const connectToDB = require("./config/db")
require("dotenv").config()


// * Connexion MongoDB
connectToDB()

// * Init App
const app = express()

// * Middlewares
app.use(express.json())
app.use(looger)

// Routes
app.use("/api/books", require("./routes/books"))
app.use("/api/authors", require("./routes/authors"))
app.use("/api/auth", require("./routes/auth"))
app.use("/api/users", require("./routes/users"))

// * Error handler middlware
app.use(notFound)
app.use(errorHandler)

// * Running the server
const PORT = process.env.PORT
app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`)
})
