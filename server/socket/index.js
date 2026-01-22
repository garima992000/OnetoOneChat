import {Server} from 'socket.io';
import socketAuth from './socketAuth.js';
import { registerSocketHandlers } from './socketHandlers.js';

export const initSocket=(server)=>{
    const io=new Server(server,{
        cors:{
            origin:"http://localhost:5173"
        }
    })
    io.use(socketAuth);

    const socketUserMap={};

    io.on('connection',(socket)=>{
        console.log('user connected',socket.id);
        socketUserMap[socket.userId]=socket.id;
        registerSocketHandlers(io,socket,socketUserMap);
        socket.on('disconnect',()=>{
            delete socketUserMap[socket.userId];
            console.log('Socket disconnected!!',socket.userId)
        })
    })
    return io;
}