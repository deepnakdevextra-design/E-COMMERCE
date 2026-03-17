export const auth= (req,res,next)=>{
req.user={id:"user id from token"};
next();
}
