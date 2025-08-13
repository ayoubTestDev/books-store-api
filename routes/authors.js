const express = require("express")
const router = express.Router()
const { Author, validateCreateAuthor, validateUpdateAuthor } = require("./../models/Author")
const asyncHandler = require("express-async-handler")
const {verifyTokenAndAdmin} = require("./../middlewares/verifyToken")


// * JSON Data
// const authors = require("./../dataTest/authors.json")

/*
    * desc    :  Get all authors with pagination
    * route   :  /api/authors
    * method  :  GET
    * access  :  public
*/
router.get("/", asyncHandler(async (req, res) => {
    const {pageNumber} = req.query
    const authorsPerPage = 3

    const authorsList = await Author.find().skip((pageNumber-1)*authorsPerPage).limit(authorsPerPage)
    res.status(200).json(authorsList)
}))

/*
    * desc    :  Get author by Id
    * route   :  /api/authors/:id
    * method  :  GET
    * access  :  public
*/
router.get("/:id", asyncHandler( async (req, res) => {
    const author = await Author.findById(req.params.id)
    if (author) {
        res.status(200).json(author)
    } else {
        res.status(404).json({ message: `book with id ${req.params.id} not found !` })
    }
}))

/*
    * desc    :  Create new author
    * route   :  /api/authors
    * method  :  POST
    * access  :  private (only admin)
*/
router.post("/", verifyTokenAndAdmin, asyncHandler(async (req, res) => {
    const { error } = validateCreateAuthor(req.body)
    if (error) {
        return res.status(400).json({ message: error.details[0].message })
    }

    const newAuthor = new Author({
        firstname: req.body.firstname,
        lastname: req.body.lastname,
        nationality: req.body.nationality,
        img: req.body.img,
    })

    const result = await newAuthor.save()
    res.status(201).json({ message: "Author created successfully...", result })
}
))

/*
    * desc    :  Update author
    * route   :  /api/authors/:id
    * method  :  PUT
    * access  :  private (only admin)
*/
router.put("/:id", verifyTokenAndAdmin , asyncHandler( async (req, res) => {
    const { error } = validateUpdateAuthor(req.body)
    if (error) {
        res.status(400).json({ message: error.details[0].message })
    }

    const author = await Author.findByIdAndUpdate(
        req.params.id,
        {
            $set : {
                firstname : req.body.firstname,
                lastname : req.body.lastname,
                nationality : req.body.nationality,
                img : req.body.img
            }
        },
        {new: true}
    )

    res.status(200).json({message : "Author Updated..", author})
}))

/*
    * desc    :  Delete author
    * route   :  /api/authors/:id
    * method  :  Delete
    * access  :  private (only admin)
*/
router.delete("/:id", verifyTokenAndAdmin ,asyncHandler( async (req, res) => {
    
    const author = await Author.findByIdAndDelete(req.params.id)
    if (author) {
        res.status(200).json({ message: "Author deleted successfully..." })
    } else {
        res.status(404).json({ message: "Author not found !" })
    }
}))



module.exports = router