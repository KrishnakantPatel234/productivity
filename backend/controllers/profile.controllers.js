import User from "../models/user.models.js";

const getProfile = async (req , res) => {
    res.json(req.user);
}

export {
    getProfile
}