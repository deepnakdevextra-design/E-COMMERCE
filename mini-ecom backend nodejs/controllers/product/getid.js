import Product from "../../model/product.js";

const getpdt = async (req, res) => {
  try{

    const { id } = req.params;
  const pdtname = await Product.findById({_id:id});

 
  if (!pdtname) {
   return res.status(404).json({
      message: "not found", 
    });
   
  }
  res.status(200).json({
    message: "received",
    product:pdtname
  });
  console.log("product:",pdtname);
  }
  
  catch(error){
    res.status(500).json({
      message:"server error"
    })
    
  }
};
export default getpdt;
