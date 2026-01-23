import MessageModel from "../Model/MessageModel.js";

export const getMessages=async(req,res)=>{
    try {
        const myId=req.userId;
        const otherUserId=req.params.userId;
        const messages=await MessageModel.find({
            $or:[
                {senderId:myId,receiverId:otherUserId},
                {senderId:otherUserId,receiverId:myId}
            ]
        }).sort({createdAt:1})
        return res.status(200).json(messages)
    } catch (error) {
        return res.status(500).json({message:'Failed to fetch messages!!'})
    }
}