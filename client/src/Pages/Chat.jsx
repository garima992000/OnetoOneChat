import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { createSocket } from "../socket";
const Chat = () => {
  const token=useSelector(state=>state.auth.jwtToken);
  const[socket,setSocket]=useState(null);
  useEffect(()=>{
    if(!token) return;
    const s=createSocket(token);
    setSocket(s);

    return()=>{
      s.disconnect();
    }

  },[token])

  useEffect(()=>{
    if(!socket) return;

    socket.on('private-message',(msg)=>{
      console.log('MEssage received',msg)
    })
    return()=>{
      socket.off('private-message')
    }
  },[socket])
  const sendMessage=()=>{
    socket.emit('private-message',{
      receiverId:'6971f2e72a468a69282d4a95',
      text:'Hello from socket'
    })
  }
  return (
    <div>
      <h2>Socket Connected</h2>
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default Chat
