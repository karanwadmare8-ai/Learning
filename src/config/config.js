import dotenv from "dotenv"


dotenv.config();
const config ={
    MONGO_URI:process.env.MONGO_URI,
    REFRESH_TOKEN_SECRET : process.env.REFRESH_TOKEN_SECRET,
    ASCESS_TOKEN_SECRET : process.env.ASCESS_TOKEN_SECRET
}
export default config;