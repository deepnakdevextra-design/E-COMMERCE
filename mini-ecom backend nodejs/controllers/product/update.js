import Product from "../../model/product.js"

export const updatepdt=async(req,res)=>{
    try{
        const {id}=req.params;
const updatepdt= await Product.findByIdAndUpdate(id,req.body,{new:true,runValidators:true});
if(!updatepdt){
    return res.status(404).json({
        message:"product not found"
    });
}
res.status(200).json({
    message:"product updated successfull",
   product:updatepdt
});
    }
    catch(error){
        res.status(500).json({
            message:error.message
        })

    }
}