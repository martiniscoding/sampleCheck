import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
    name:"user",
    initialState:{
        userData:null,
        users:null,
        selectedUser:null,
        messages:[],
        onlineUsers:null,
        socket : null
    },
    reducers:{
        setUserdata : (state,action)=>{
            state.userData= action.payload
        },
        setusers:(state,action)=>{
            state.users= action.payload
        },
        setselectedUser:(state,action)=>{
            state.selectedUser= action.payload
        },
        setmessages: (state,action)=>{
            state.messages= action.payload
        },
        setOnlineUsers : (state,action)=>{
            state.onlineUsers= action.payload
        },
        setsocket: (state,action)=>{
            state.socket= action.payload
        }
    }
})

export const {setUserdata, setusers,setselectedUser,setmessages, setOnlineUsers ,setsocket} = userSlice.actions
export default userSlice.reducer
