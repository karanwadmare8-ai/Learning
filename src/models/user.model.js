import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true
    },
    name:{
        type:String,
        required: true
    },
    passwordHash:{
        type: String,
        required: true

    },
    role: {
        type: String,
        default:"user",
        enum:["user","seller"]
    }
})
const userModel=mongoose.model("usermodel",userSchema);
export default userModel;