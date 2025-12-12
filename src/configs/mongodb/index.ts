import mongoose from "mongoose";
import * as dotenv from 'dotenv'
import { startServer } from "../server";
dotenv.config()

const startMongoDbServer = () => {
    const url = process.env.DBURL as string
    mongoose.connect(url)
    var db = mongoose.connection
    db.on('error', console.error.bind(console, 'db connection error'))
    db.once('open', () => {
        dbInititate()
        startServer()
        console.log("Db connected")
    })
    
}

// used to set up initial data to the database
const dbInititate = async () => {
}

export default startMongoDbServer