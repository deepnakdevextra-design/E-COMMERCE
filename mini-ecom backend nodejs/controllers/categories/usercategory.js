import categories from "../../model/category.js"

export const getcategories=async (req,res)=>{
    try{
        const newCategory=await categories.find().sort({name:1});
res.status(200).json({
    message:"found",
    newCategory
})

console.log(newCategory);
    }
    catch(error){
        res.status(500).json({
            message:"server error",
            error:error.message
        })

    }
}