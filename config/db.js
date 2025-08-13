const mongoose = require("mongoose")

async function connectToDB(){
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connect to MongoDB...");
    } catch (error) {
        console.log("Connect failed to MongoDB : ", error);
    }
}

module.exports = connectToDB

// mongoose.connect(process.env.MONGO_URI)
//     .then(()=>console.log("Connected to mongodb"))
//     .catch(()=> console.log("Connexion mongodb fieled.."))