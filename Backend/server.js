const path = require("node:path")
require("dotenv").config({ path: path.join(__dirname, ".env") })
const app = require("./src/app")
const connectToDB = require("./src/config/database")

const PORT = Number(process.env.PORT || 3000)

async function startServer() {
    await connectToDB()
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`)
    })
}

startServer().catch((error) => {
    console.error("Failed to start the server:", error.message)
    process.exit(1)
})