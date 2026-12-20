import userModel from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import { generateAscessToken,generateRefreshToken } from "../utils/auth.utils.js";
export async function register (req,res){
    const {email , name, password}=req.body;
    const isUserExists =userModel.findOne({email});
    if(isUserExists){
        return res.status(400).json({
            message:"User already exists with this email ",
            errors:({
                field:"email",
                message:"User already exists with this email"
            })

        })
    }
    //means that user is new 
    const passwordHash= await bcryptjs.hash(password,12);
    const newuser = await userModel.create({
        email,name,passwordHash
    })
    const ascessToken=generateAscessToken({userId: newuser._id,
        role:user.role
    })
    const refreshToken = generateRefreshToken({
        userId: newuser._id,
        role: user.role
    })
}