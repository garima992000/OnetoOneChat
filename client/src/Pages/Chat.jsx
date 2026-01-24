import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createSocket } from "../socket";
import { useGetMessagesQuery } from "../Store/Slice/APISlice";
import UsersList from "../Components/UsersList";
import "../CSS/Chat.css";
import { logout } from "../Store/Slice/authSlice";
const Chat = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedUser, setSelectedUser] = useState(null);

  const myUserId = useSelector((state) => state.auth.userId);
  const receiverId = selectedUser?._id;

  const {
    data: oldMessages = [],
    isSuccess,
    refetch,
  } = useGetMessagesQuery(receiverId, {
    skip: !receiverId,
  });
  const token = useSelector((state) => state.auth.jwtToken);
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    if (isSuccess) {
      setMessages(oldMessages);
      console.log(oldMessages);
    }
  }, [isSuccess, oldMessages]);
  useEffect(() => {
    if (!token) return;
    const s = createSocket(token);
    setSocket(s);

    return () => {
      s.disconnect();
    };
  }, [token]);

  useEffect(() => {
    if (!socket) return;

    socket.on("private-message", (msg) => {
      if (msg.senderId === myUserId) return;
      setMessages((prev) => [...prev, msg]);
    });
    return () => {
      socket.off("private-message");
    };
  }, [socket, myUserId]);

  useEffect(() => {
    if (receiverId && myUserId) {
      refetch();
    }
  }, [receiverId, myUserId]);
  const sendMessage = () => {
    if (!text.trim()) return;
    socket.emit("private-message", {
      receiverId,
      text,
    });

    setMessages((prev) => [...prev, { senderId: myUserId, text }]);

    setText("");
  };
  const handleUser = (user) => {
    setSelectedUser(user);
    localStorage.setItem("selectedUser", JSON.stringify(user));
  };
  useEffect(() => {
    const savedUser = localStorage.getItem("selectedUser");
    if (savedUser) {
      setSelectedUser(JSON.parse(savedUser));
    }
  });
  const handleDelete = async () => {
    await dispatch(logout());
    localStorage.clear();
    if (socket) {
      socket.disconnect();
    }
    navigate("/login");
  };

  return (
    <div className="chat-container">
      <div className="users-list">
        <UsersList onSelectUser={handleUser} />
      </div>

      <div className="chat-area">
        {!selectedUser ? (
          <div className="chat-header">
            <h3>Select a user to start chatting</h3>
          </div>
        ) : (
          <>
            <div className="chat-header">
              <h3>{selectedUser.name}</h3>
              <button className="logout-btn" onClick={handleDelete}>
                Logout
              </button>
            </div>

            <div className="messages-container">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`message ${
                    msg.senderId === myUserId ? "my-message" : "their-message"
                  }`}
                >
                  {msg.text}
                </div>
              ))}
            </div>

            <div className="message-input">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type a message..."
              />
              <button onClick={sendMessage}>➤</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Chat;
