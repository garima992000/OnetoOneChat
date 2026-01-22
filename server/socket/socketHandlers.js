export const registerSocketHandlers=(io,socket,socketUserMap)=>{
    socket.on('private-message',({receiverId,text})=>{
        const receiverSocketId=socketUserMap[receiverId];
        if(receiverSocketId){
            io.to(receiverSocketId).emit('private-message',{
                senderId:socket.userId,
                text
            })
        }
    })
}