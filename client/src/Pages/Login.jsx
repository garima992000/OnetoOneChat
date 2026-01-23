import React from 'react'
import { useState } from 'react';
import '../CSS/Login.css'
import { Link, useNavigate } from 'react-router-dom';
import { useLoginUserMutation } from '../Store/Slice/APISlice';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../Store/Slice/authSlice';
const Login = () => {
  const dispatch=useDispatch();
    const navigate=useNavigate();
    const[loginUser]=useLoginUserMutation();
    const[loginFormData,setLoginFormData]=useState({
    email:'',
    password:''
  })
  const handleChange=(e)=>{
    const {name,value}=e.target;
    setLoginFormData((prev)=>({
      ...prev,
      [name]:value
    }))
  }
  const handleSubmit=async(e)=>{
    e.preventDefault();
    try {
        const res=await loginUser(loginFormData).unwrap();
        console.log('login response',res)
        const{message,status,jwtToken,name,userId}=res;
        if(status===true){
            toast.success(message);
            dispatch(loginSuccess({jwtToken,userName:name,userId}))
            localStorage.setItem('loggedInUser',name);
            localStorage.setItem('jwtToken',jwtToken);
            localStorage.setItem('userId',userId)
            setTimeout(()=>{
                navigate('/chat')
            },1000)
        }
        else{
          toast.error(message)
        }
    } catch (error) {
        console.error('Login Failed',error)
    }
  }
  return (
    <div className="login-page">
    <div className="login-container">
      <h2>Login</h2>

      <form>
        <div>
          <label>Email</label>
          <input type="email" name='email' placeholder="Enter your email" onChange={handleChange} required />
        </div>

        <div>
          <label>Password</label>
          <input type="password" name='password' placeholder="Enter your password" onChange={handleChange} required />
        </div>

        <button type="submit" onClick={handleSubmit}>
          LogIn
          </button>
      </form>
      <p>
        Don’t have an account? <Link to="/register"><span>Register</span></Link>
      </p>
    </div>
    </div>
  )
}

export default Login
