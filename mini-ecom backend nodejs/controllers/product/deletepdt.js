import Product from "../../model/product.js";


export const deletpdt= async (req,res)=>{
try{
    const {id}=req.params;
    const deletepdts= await Product.findByIdAndDelete(id);
    if (!deletepdts){
        return res.status(404).json({
            message:"product not found"
        });
    }
    res.status(200).json({
        message:"product delete succesful",
        deletepdts
    })

}
catch(error){
    res.status(500).json({
        message:"sever error",
        error:error.message
    })

}

}