import express from "express"
import connectDb from "../config/db.js";
import authRoutes from "../routes/auth.route.js"



const app =express();

app.use(express.json());

await connectDb();

app.use("/api/auth",authRoutes)



export default app ;