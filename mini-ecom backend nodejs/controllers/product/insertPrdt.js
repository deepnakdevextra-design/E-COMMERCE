import Product from "../../model/product.js";


export const insertproduct= async (req,res)=>{
    try{

        const {name,description,price,stock}=req.body;
    console.log(req.body);


        const products = await Product.insertMany({name,description,price,stock});
    console.log("productsss:",products);
    
    
        res.status(201).json(
            {message:"insert success",
                products
            })
           
       
    }
    catch(error){
        res.status(500).json({
            message:"server error"
           
        })

    }
}


