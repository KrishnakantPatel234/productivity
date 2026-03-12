import jwt from "jsonwebtoken";
import User from "../models/user.models.js";

const authMiddleware = async (req , res , next) => {
    const token = req.cookies.token;

    if(!token){
        return res.status(401).json({messsage : "You are not authorized"});
    }

    const decoded = jwt.verify(token , process.env.JWT_SECRET);

    const user = await User.findById(decoded._id);

    req.user = user;

    next();
}

export default authMiddleware;