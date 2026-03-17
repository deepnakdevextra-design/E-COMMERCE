
import categories from "../../model/category.js";
import Category from "../../model/category.js";

export const createCategory=async (req,res)=>{
    try{
        const {name}=req.body;

        if(!name){
            return res.status(400).json({
                message:"category name is required"
            });
        }
      const exist= await categories.findOne({name});
      if(exist){
        res.status(409).json({
            message:"category is already exist",
            exist
        });
        
      }
      const newCategory= await categories.create({name});
      return res.status(201).json({
        message:"category is created succesfully",
        category:newCategory
      });
    }
    catch(error){
res.status(500).json({
    message:"server error",
    error:error.message
})
    }
}
