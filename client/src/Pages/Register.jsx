import React from 'react'
import { useState } from 'react';
import '../CSS/Register.css'
import { Link, useNavigate } from 'react-router-dom';
import { useRegisterUserMutation } from '../Store/Slice/APISlice';
import { toast } from 'react-toastify';
const Register = () => {
    const navigate=useNavigate();
    const[registerUser]=useRegisterUserMutation();
    const[registerFormData,setRegisterFormData]=useState({
        email:'',
        password:''
      })
      const handleChange=(e)=>{
        const {name,value}=e.target;
        setRegisterFormData((prev)=>({
          ...prev,
          [name]:value
        }))
      }
      const handleSubmit=async(e)=>{
          e.preventDefault();
          try {
              const res=await registerUser(registerFormData).unwrap();
              console.log('register user',res)
              const{message,status}=res;
              if(status===true){
                  toast.success(message);
                  setTimeout(()=>{
                      navigate('/login')
                  },1000)
              }
          } catch (error) {
              console.error('Register Failed',error)
          }
        }
  return (
    <div className="register-page">
    <div className="register-container">
      <h2>Register</h2>

      <form>
        <div>
          <label>Name</label>
          <input type="text" name='name' placeholder="Enter your name" onChange={handleChange} required />
        </div>

        <div>
          <label>Email</label>
          <input type="email" name='email' placeholder="Enter your email" onChange={handleChange} required />
        </div>

        <div>
          <label>Password</label>
          <input type="password" name='password' placeholder="Enter your password" onChange={handleChange} required />
        </div>

        <button type="submit" onClick={handleSubmit}>
          Register
          </button>
      </form>
      <p>
        Already have an account? <Link to="/login"><span>Login</span></Link>
      </p>
    </div>
    </div>
  )
}

export default Register
