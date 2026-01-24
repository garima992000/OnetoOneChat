import MessageModel from "../Model/MessageModel.js"

export const registerSocketHandlers=(io,socket,socketUserMap)=>{
    socket.on('private-message',async({receiverId,text})=>{
        try {
            const savedMessage=await MessageModel.create({
                senderId:socket.userId,
                receiverId,
                text
            })
            const receiverSocketId=socketUserMap[receiverId];
            if(receiverSocketId){
                io.to(receiverSocketId).emit('private-message',{
                    senderId:socket.userId,
                    text,
                    createdAt:savedMessage.createdAt
                })
            }
        } catch (error) {
            console.error('Error Saving Message',error)
        } 
    })
}