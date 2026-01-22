import { createSlice } from "@reduxjs/toolkit";

const authSlice=createSlice({
    name:'auth',
    initialState:{
        jwtToken:null,
        isAuthenticated:false,
        userName:null,
        
    },
    reducers:{
        loginSuccess:(state,action)=>{
            state.jwtToken=action.payload.jwtToken;
            state.userName=action.payload.userName;
            state.isAuthenticated=true
        },
        logout:(state)=>{
            state.jwtToken=null;
            state.isAuthenticated=false;
            state.userName=null;
        },
        restoreSession:(state,action)=>{
           state.jwtToken=action.payload.jwtToken;
            state.userName=action.payload.userName;
            state.isAuthenticated=true 
        }
    }
})
export const { loginSuccess, logout, restoreSession } = authSlice.actions;
export default authSlice.reducer;