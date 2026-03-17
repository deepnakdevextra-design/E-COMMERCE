import Cart from "../../model/cart.js";


export const addcart=async (req,res)=>{
   try{
    const userId=req.user.id;
    const {productId,quantity}=req.body;

    const cart=await Cart.findOne({user:userId});
    if(!cart){
        //create new cart
        cart=new Cart({
            user:userId,
            items:[{product:productId,quantity}]
        });
    }
    else{
        //check if pdt alredy exist 
        const itemIndex= Cart.items.findIndex(
           item=>item.product.toString()===productId
        );
        if(itemIndex>-1){
           cart.items[itemIndex].quantity+=quantity;

        }
        else{
            cart.items.push({product:productId,quantity})

        }

    }
    await cart.save();
    res.status(200).json({
        message:"product added to cart",
        cartart
    });
    

   }
   catch(error){
    res.status(500).json({
message:"server error",
error:error.message
    })
   } 
}
