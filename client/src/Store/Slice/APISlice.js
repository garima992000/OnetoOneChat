import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const api=createApi({
    reducerPath:'api',
    baseQuery:fetchBaseQuery({
        baseUrl:'http://localhost:7000/chat',
        prepareHeaders:(headers,{getState})=>{
            const token=getState().auth.jwtToken;
            if(token){
                headers.set('authorization',`Bearer ${token}`)
            }
        }
    }),
    endpoints:(builder)=>({
       loginUser:builder.mutation({
        query:(loginData)=>({
            url:'/login',
            method:'POST',
            body:loginData
        })
       }),
       registerUser:builder.mutation({
        query:(registerData)=>({
            url:'/register',
            method:"POST",
            body:registerData
        })
       }),
       getMessages:builder.query({
        query:(userId)=>`/messages/${userId}`
       })
    })
})

export const {useLoginUserMutation,useRegisterUserMutation,useGetMessagesQuery}=api;