import Product from "../../model/product.js";

const pdtget=async (req,res)=>{
try{

    const pdtsget=await Product.find()
    res.status(200).json({
        message:"listed",
        product:pdtsget
    })
    console.log(pdtsget);
}
catch(error){
    res.status(500).json({
        message:error.message
    })

}




}
export default pdtget;