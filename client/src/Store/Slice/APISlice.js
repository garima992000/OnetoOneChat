import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const api=createApi({
    reducerPath:'api',
    baseQuery:fetchBaseQuery({
        baseUrl:'http://localhost:9000',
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
            url:'/chat/login',
            method:'POST',
            body:loginData
        })
       }),
       registerUser:builder.mutation({
        query:(registerData)=>({
            url:'/chat/register',
            method:"POST",
            body:registerData
        })
       }),
       getMessages:builder.query({
        query:(userId)=>`/messages/${userId}`
       }),
       getUsers:builder.query({
        query:()=>`/chat/getUsers`
       })
    })
})

export const {useLoginUserMutation,useRegisterUserMutation,useGetMessagesQuery,useGetUsersQuery}=api;