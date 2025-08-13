const express = require("express")
const router = express.Router()
const {Book, validateCreateBook, validateUpdateBook} = require("./../models/Book")
const asynHandler = require("express-async-handler")
const {verifyTokenAndAdmin} = require("./../middlewares/verifyToken")


// * JSON Data
// const books = require("./../dataTest/books.json")

/*
    * desc    :  Get all books
    * route   :  /api/books
    * method  :  GET
    * access  :  public
*/
router.get("/", asynHandler( async(req, res)=>{
    // const booksList = await Book.find()
    const booksList = await Book.find({price:{$lt: 30}})
        .populate("author",["_id", "firstname", "lastname"])
    res.status(200).json(booksList)
}))

/*
    * desc    :  Get book by id
    * route   :  /api/books/:id
    * method  :  GET
    * access  :  public
*/
router.get("/:id", asynHandler( async (req, res)=>{
    const book = await Book.findById(req.params.id)
        .populate("author",["_id", "firstname", "lastname"])
    if(book){
        res.status(200).json(book)
    }else{
        res.status(404).json({message: `book with id ${req.params.id} not found !`})
    }
}))

/*
    * desc    :  Create new book
    * route   :  /api/books
    * method  :  POST
    * access  :  private (only admin)
*/
router.post("/", verifyTokenAndAdmin, asynHandler( async (req, res)=>{
    const {error} = validateCreateBook(req.body)
    if(error){
        return res.status(400).json({message : error.details[0].message})
    }

    let newBook = new Book({
        name: req.body.name,
        description: req.body.description,
        author: req.body.author,
        price: req.body.price,
        cover: req.body.cover
    })
    const result = await newBook.save()
    res.status(201).json({message : "The book created successfully", result})
}))

/*
    * desc    :  Update book
    * route   :  /api/books/:id
    * method  :  PUT
    * access  :  private (only admin)
*/
router.put("/:id", verifyTokenAndAdmin, asynHandler( async (req, res)=>{
    const {error} = validateUpdateBook(req.body)
    if(error){
        res.status(400).json({message : error.details[0].message})
    }
    
    // const bookId = parseInt(req.params.id)
    // const book = books.find(bk=> bk.id === bookId)
    // if(book){
    //     res.status(200).json({message : "The book updated successfully"})
    // }else{
    //     res.status(404).json({message : "book not found"})
    // }
    const book = await Book.findByIdAndUpdate(
        req.params.id,
        {
            $set : {
                name: req.body.name,
                description: req.body.description,
                author: req.body.author,
                price: req.body.price,
                cover: req.body.cover
            }
        },
        {new : true}
    )

    res.status(200).json({message : "Author Updated..", book})
}))


/*
    * desc    :  Delete book
    * route   :  /api/books/:id
    * method  :  DELETE
    * access  :  private (only admin)
*/
router.delete("/:id", verifyTokenAndAdmin, asynHandler ( async (req, res)=>{ 
    const book = await Book.findByIdAndDelete(req.params.id)
    if(book){
        res.status(200).json({message : "The book deleted successfully"})
    }else{
        res.status(404).json({message : "book not found"})
    }
}))



module.exports = router