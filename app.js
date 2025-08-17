const express = require("express")
const {looger} = require("./middlewares/looger")
const {notFound, errorHandler} = require("./middlewares/errors")
const connectToDB = require("./config/db")
require("dotenv").config()
const path =require("path")
const helmet = require("helmet")
const cors = require("cors")


// * Connexion MongoDB
connectToDB()

// * Init App
const app = express()

// static folder
app.use(express.static(path.join(__dirname,"images")))

// * Middlewares
app.use(express.json())
app.use(express.urlencoded({extended: false}));
app.use(looger)

// helmet
app.use(helmet()) // add some headers to the response, it help secure Express apps by setting HTTP response headers 

// cors
app.use(cors({
    origin:"*"
}))

// Set View Engine
app.set('view engine', 'ejs');

// Routes
app.use("/api/books", require("./routes/books"))
app.use("/api/authors", require("./routes/authors"))
app.use("/api/auth", require("./routes/auth"))
app.use("/api/users", require("./routes/users"))
app.use("/api/upload", require("./routes/upload"))
app.use("/password", require("./routes/password"));

// * Error handler middlware
app.use(notFound)
app.use(errorHandler)

// * Running the server
const PORT = process.env.PORT
app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`)
})
