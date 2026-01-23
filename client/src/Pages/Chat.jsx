import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { createSocket } from "../socket";
import { useGetMessagesQuery } from "../Store/Slice/APISlice";
const Chat = () => {
  const myUserId=useSelector(state=>state.auth.userId);
  const receiverId='6971f2e72a468a69282d4a95';
  const{data:oldMessages=[],isSuccess}=useGetMessagesQuery(receiverId);
  const token=useSelector(state=>state.auth.jwtToken);
  const[socket,setSocket]=useState(null);
  const[messages,setMessages]=useState([]);
  const[text,setText]=useState("");
  useEffect(()=>{
    if(isSuccess){
      setMessages(oldMessages)
    }
  },[isSuccess,oldMessages])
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

    socket.on("private-message", (msg) => {
    if (msg.senderId === myUserId) return; // 👈 KEY LINE
    setMessages((prev) => [...prev, msg]);
  });
    return()=>{
      socket.off('private-message')
    }
  },[socket,myUserId])
  const sendMessage=()=>{
    if(!text.trim()) return;
    socket.emit('private-message',{
      receiverId,
      text
    })

    setMessages((prev)=>[
      ...prev,
      {senderId:myUserId,text}
    ])

    setText('');
  }
  return (
    <div>
      <h2>Chat</h2>

      <div>
        {
          messages.map((msg,i)=>(
            <p key={i} style={{color:'white'}}>
              <b style={{color:'white'}}>
                {msg.senderId===myUserId?"Me" : "Them"}
              </b>{" "}
              {msg.text}
            </p>
          ))
        }
      </div>
      <input value={text} onChange={(e)=>setText(e.target.value)}
      placeholder="Type message.."/>
      <button onClick={sendMessage}>Send</button>
    </div>
  )
}

export default Chat
