import mongoose from "mongoose";
import User from "./user.js";
import Product from "./product.js";

const cartSchema=new mongoose.Schema({
    user:{
    type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true,
        unique:true
    },
    items:[{
        product:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"prdtuser",
            required:true
        },
        quantity:{
            type:Number,
            required:true,
            default:1,
            min:1
        }
    }]
})
const Cart= mongoose.model("Cart",cartSchema);
export default Cart;