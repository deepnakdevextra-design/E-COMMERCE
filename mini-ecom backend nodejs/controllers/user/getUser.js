import User from "../../model/user.js";

export const getUserByEmail=async (req,res)=>{
    try{
const {email}=req.body;

const user=await User.findOne({ email});

if(!user){
    return res.status(404).json({
        message:"user not found"
    });  
}
const ismatch=await bcrypt.compare(password,user.password)
if (!ismatch){
    return res.status(401).json({
        message:"invalid"
    })
}
res.status(200).json({
    message:"user found"
});
    }
    catch(error){
        res.status(500).json({
            message:"server error",
            error:error.message
        });


    }
}