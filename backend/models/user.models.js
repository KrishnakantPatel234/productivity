import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

const userSchema = mongoose.Schema({
    name : {
        type : String,
        trim : true,
        required : true
    },
    avatar : String,  // make it buffer later or multer
    email : {
        type : String,
        trim : true,
        required : true
    },
    password : {
        type : String,
        trim : true,
        required : true
    },
    rank : {
        type : String,
        default : "bronze V"
    },
    rankinfriends : String,
    totalhours : {
        type : Number,
        default : 0
    },
    maxstreak : {
        type : Number,
        default : 0
    },
    currentstreak : {
        type : Number,
        default : 0
    },
    sessions: [
        {
            duration: Number, // minutes
            date: {
            type: Date,
            default: Date.now
            }
        }
    ],
    isVerified: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    todayHours: {
        type: Number,
        default: 0
    },
    tasks: [
        {
            title: String,
            completed: {
            type: Boolean,
            default: false
            },
            date: Date
        }
    ],
    xp: {
        type: Number,
        default: 0
    },
    country : {
        type : String,
        default : "India"
    }
})

userSchema.pre("save" , async function(){
    if(!this.isModified("password")) return;

    let hash = await bcrypt.hash(this.password , 10);
    this.password = hash;
    return;
})

userSchema.methods.comparePassword = async function(password){
    return await bcrypt.compare(password , this.password);
}
    
const User = mongoose.model("User" , userSchema);
export default User;