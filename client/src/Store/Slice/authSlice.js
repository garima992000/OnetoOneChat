import { createSlice } from "@reduxjs/toolkit";

const authSlice=createSlice({
    name:'auth',
    initialState:{
        jwtToken:null,
        isAuthenticated:false,
        userName:null,
        userId:null,
        selectedUser:null
    },
    reducers:{
        loginSuccess:(state,action)=>{
            state.jwtToken=action.payload.jwtToken;
            state.userName=action.payload.userName;
            state.isAuthenticated=true
            state.userId = action.payload.userId; 
        },
        logout:(state)=>{
            state.jwtToken=null;
            state.isAuthenticated=false;
            state.userName=null;
            state.userId = null;
            state.selectedUser=null;
        },
        restoreSession:(state,action)=>{
           state.jwtToken=action.payload.jwtToken;
            state.userName=action.payload.userName;
            state.isAuthenticated=true ;
            state.userId = action.payload.userId; 
        }
    }
})
export const { loginSuccess, logout, restoreSession } = authSlice.actions;
export default authSlice.reducer;