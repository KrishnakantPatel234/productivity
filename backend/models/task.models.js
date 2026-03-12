import mongoose, { MongooseError } from "mongoose";

const taskSchema = mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true
    },
    createdat : {
        type : Date,
        default : Date.now
    },
    title : {
        type : String,
        required : true,
        trim : true,
    },
    description : {
        type : String,
        trim : true
    },
    completed : {
        type : Boolean,
        default : false
    },
    priority : {
        type : String,
        enum : ["common" , "rare" , "epic" , "legendry"],
        default  : "common"
    },
})

const Task = mongoose.model("Task" , taskSchema);
export default Task;