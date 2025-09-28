import { exit } from "node:process"
import db from "../config/db"
import { log } from "node:console"

const clearDB = async () => {
    try {
        await db.sync({ force: true })
        console.log("Database cleared")
        exit(0)
    } catch (error) {
        console.log("Error clearing database:", error)
        exit(1)
    }
}

if (process.argv[2] === "--clear") {
    clearDB()
}