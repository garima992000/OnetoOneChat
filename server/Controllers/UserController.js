import UserModel from "../Model/AuthModel.js";
import mongoose from 'mongoose'
export const getUsers=async(req,res)=>{
    try {
        const myId=new mongoose.Types.ObjectId(req.user);
        const users=await UserModel.find(
            {_id:{$ne:myId}},
            {password:0}
        )
        return res.json({message:'Got users',status:true,allusers:users})
    } catch (error) {
       return res.json({message:error.message,status:false}) 
    }
}