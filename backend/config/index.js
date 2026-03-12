import mongoose from "mongoose";

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Mongodb connected successfully");
    }catch(err){
        console.log("mongodb connection error : " , err);
        process.exit(1);
    }
} 

export default connectDB;