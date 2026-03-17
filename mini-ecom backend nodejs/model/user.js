import mongoose from "mongoose"

const userSchema= new mongoose.Schema({
    name:{
        type: String,
        required:true,
        trim:true
    },
    email:{
        type: String,
        required:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum:["admin","user"],
        default:"user",
    }
    
} )
const User= mongoose.model("user",userSchema);
export default User;