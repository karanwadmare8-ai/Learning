import {body, validationResult} from "express-validator"
import { register } from "../controllers/auth.controller.js";
export const registerValidator =[
    body('email')
        .exists().withMessage("Email is required ").bail()
        .trim()
        .isEmail().withMessage("Enter a valid Email"),
    body('name')
        .exists().withMessage("Name is reqired ").bail()
        .isString().withMessage("Name must be a String")
        .trim()
        .isLength({min:3,max:50}).withMessage("Name must be between 3 to 50 characters"),

    body('password')
        .exists().withMessage("Password is required").bail()
        .trim()
        .isString().withMessage("Password must be a string ")
        .isLength({min:8,max:14}).withMessage("Password shoud be between 8 to 14 characters"),
    (req,res,next)=>{
        const errors=validationResult(req);
        if(!errors.isEmpty()){
            return res.status(400).json({
                message:"Invalid Request",
                errors: errors.array()
            })
        }
        next()
    }


]
