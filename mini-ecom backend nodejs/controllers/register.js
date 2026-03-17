
import User from "../model/user.js";
import bcrypt from "bcrypt";

export const register = async (req,res)=>{ 
   try{    
       const {name,email,password} = req.body;
       //validate
       if(!name||!email||!password){
        return res.status(400).json({
            message:"all field are required"
        });
    }
    //check user exist
    const existUser=await User.findOne({email});
    if(existUser){
        res.status(409).json({
            message:"user already exist"
        });
       }
const hashpassword=await bcrypt.hash(password,10);

       const user = new User({
       name,
       email,
       password:hashpassword
       });
       await user.save();

       res.status(201).json({
        message:"user registered",
        userId:user._id
       })

       
   } 
   catch(error){
    res.status(500).json({
        message:"server error",
        error:error.message
    });
   }
}



