import jwt from 'jsonwebtoken';

export const Auth=(req,res,next)=>{
    try {
       const token=req.headers['authorization'];
       if(!token){
        return res.json({message:'Token not provided!!',status:false})
       } 
       const auth=token.split(" ")[1];
       if(!auth){
        return res.json({message:'Invalid Token format!!',status:false})
       }
       const decode=jwt.verify(auth,process.env.SECRET_KEY);
       console.log("JWT DECODE:", decode);
       req.user=decode.id;
       next();
    } catch (error) {
      return res.json({message:error.message})  
    }
}