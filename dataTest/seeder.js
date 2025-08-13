const {Author} = require("../models/Author")
const {Book} = require("../models/Book")
const mongoose = require("mongoose")

// * Connexion MongoDB
mongoose.connect("mongodb://localhost:27017/bookStoreDB")
    .then(()=>console.log("Connected to mongodb"))
    .catch(()=> console.log("Connexion mongodb fieled.."))

const authors = require("./authors.json")
const books = require("./books.json")

const insertAuthors = async ()=>{
    try {
        await Author.insertMany(authors)
        console.log("data imported...");
    } catch (error) {
        console.log(error);
        process.exit(1)
    }
}

const removeAuthors = async ()=>{
    try {
        await Author.deleteMany()
        console.log("data removed...");
    } catch (error) {
        console.log(error);
        process.exit(1)
    }
}

const insertBooks = async ()=>{
    try {
        const authors = await Author.find()
        const newBooks = books.map((bk,idx)=>{            
           bk.author = authors[parseInt(idx/10)]._id
           return bk
        })
        await Book.insertMany(newBooks)
        console.log("data imported...");
    } catch (error) {
        console.log(error);
        process.exit(1)
    }
}

const removeBooks = async ()=>{
    try {
        await Book.deleteMany()
        console.log("data removed...");
    } catch (error) {
        console.log(error);
        process.exit(1)
    }
}


if(process.argv[2]==="-insertAuthors"){
    // removeAuthors()
    insertAuthors()
}else if(process.argv[2]==="-removeAuthors"){
    removeAuthors()
}else if(process.argv[2]==="-insertBooks"){
    insertBooks()
}else if(process.argv[2]==="-removeBooks"){
    removeBooks()
}