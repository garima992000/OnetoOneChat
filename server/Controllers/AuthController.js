import bcrypt from 'bcrypt';
import UserModel from '../Model/AuthModel.js';
import jwt from 'jsonwebtoken';
export const register=async(req,res)=>{
    try {
       const {name,email,password}=req.body;
       const checkUser=await UserModel.findOne({email});
       if(checkUser){
        return res.json({message:'User already exists...You can login...',status:false})
       }
       const newUser=new UserModel({name,email,password});
       newUser.password=await bcrypt.hash(password,10);
       await newUser.save();
       return res.json({message:'User created!!',status:true,user:newUser})
    } catch (error) {
        return res.json({message:error.message})
    }
}


export const login=async(req,res)=>{
try {
    const{email,password}=req.body;
    const checkEmail=await UserModel.findOne({email});
    if(!checkEmail){
        return res.json({message:'Incorrect Email entered!!',status:false})
    }
    const checkPassword=await bcrypt.compare(password,checkEmail.password);
    if(!checkPassword){
        return res.json({message:'Incorrect Password entered!!',status:false})
    }
    const jwtToken=jwt.sign(
        {email:checkEmail.email,id:checkEmail._id},
        process.env.SECRET_KEY,
        {expiresIn:'2h'}
    )
    return res.json({message:'User successfully logged In !!',status:true,jwtToken:jwtToken,name:checkEmail.name,userId:checkEmail._id})
} catch (error) {
    return res.json({message:error.message})
}
}