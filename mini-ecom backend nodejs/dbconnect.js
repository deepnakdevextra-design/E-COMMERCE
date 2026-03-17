import mongoose from 'mongoose';
import dotenv from 'dotenv'
dotenv.config()

const mongodbURL= process.env.connetionstring

export default async function connect(){
   const result = await mongoose.connect(mongodbURL);
  if(result){
    try{
        console.log("susccess");
        
    }
    catch(err){
        console.log("failed",err);     

    }
  } 
  
}


