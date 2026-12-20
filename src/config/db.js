import mongoose from "mongoose"
import config from "./config.js"

export default async function connectDb() {
    if (!config.MONGO_URI) {
        throw new Error("MONGO_URI is not defined in .env");
    }
    await mongoose.connect(config.MONGO_URI);
    console.log("connected to the database");
}


