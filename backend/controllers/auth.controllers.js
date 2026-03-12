import User from "../models/user.models.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const registerUser = async (req , res) => {
    const {email , name , password} = req.body;

    let user = await User.findOne({email});

    if(user){
        return res.status(401).json({
            message : "User already exists , please login",
        })
    }
    user = await User.create({
        email,
        name,
        password
    });

    const token = jwt.sign(
        {_id : user._id}, 
        process.env.JWT_SECRET,
        {expiresIn : "3d"}
    );
    
    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict"
    });

    res.status(201).json({
        user : {
            _id : user._id,
            name : user.name,
            email : user.email
        },
        token
    })

}

const loginUser = async (req , res) => {
    const {email , password} = req.body;

    let user = await User.findOne({email});

    if(!user){
        return res.status(401).json({
            message : "email or password invalid"
        });
    }

    const isMatched = await user.comparePassword(password);

    if(!isMatched){
        return res.status(401).json({
            message : "email or password invalid"
        });
    }
    
    const token = jwt.sign(
        {_id : user._id},
        process.env.JWT_SECRET,
        {expiresIn : "2d"}    
    );

    res.cookie("token", token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict"
    });

    res.status(200).json({
        message : "You logged in successfully",
        user : {
            _id :  user._id,
            name : user.name,
            email : user.email,
            currentstreak : user.currentstreak
        }
    });
}

export {
    registerUser,
    loginUser
}