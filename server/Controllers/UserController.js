import UserModel from "../Model/AuthModel.js";

export const getUsers=async(req,res)=>{
    try {
        const myId=req.user;
        const users=await UserModel.find(
            {_id:{$ne:myId}},
            {password:0}
        )
        return res.json({message:'Got users',status:true,allusers:users})
    } catch (error) {
       return res.json({message:error.message,status:false}) 
    }
}