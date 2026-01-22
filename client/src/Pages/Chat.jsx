import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../Store/Slice/authSlice';
import { useNavigate } from 'react-router-dom';

const Chat = () => {
    const navigate=useNavigate();
    const user=useSelector(state=>state.auth.userName);
    const dispatch=useDispatch();
    const handleLogout=()=>{
        dispatch(logout());
        localStorage.clear();
        navigate('/login')
    }
  return (
    <div>
      <h1>HI {user} </h1>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Chat
