import config from "../config/config.js";
import jwt from "jsonwebtoken"

export function generateAscessToken({userId,role}){
    const ascessToken=jwt.sign({userId,role},
        config.ASCESS_TOKEN_SECRET,
        {expiresIn:"15Min"});
    return ascessToken;
}   

export function generateRefreshToken({userId,role}){
    const refreshToken=jwt.sigh({userId,role},
        config.REFRESH_TOKEN_SECRET,
        {expiresIn:"7Days"}
    );
    return refreshToken;

}
