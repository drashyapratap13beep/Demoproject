const mongoose = require("mongoose")
const MONGO_URI = process.env.MONGO_URI

async function connectToDB() {
    try {
        await mongoose.connect(MONGO_URI)
        console.log("Connected to Database")
    } catch (err) {
        console.error("MongoDB connection failed:", err.message)
        throw err
    }
}

module.exports = connectToDB