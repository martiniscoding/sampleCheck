import React, { useEffect, useMemo } from 'react'
import axios from 'axios'
import { Navigate, Route, Routes, useFetcher } from 'react-router-dom'
import Singin from './pages/signin'
import Signup from './pages/signup'
import { Toaster } from 'react-hot-toast'
import ChatPage from './pages/ChatPage'
import { useDispatch, useSelector } from 'react-redux'
import Signin from './pages/signin'
import { io } from 'socket.io-client'
import { setOnlineUsers, setsocket, setUserdata } from './redux/userSlice'
import { FRONTEND_URL } from '../URL'

function App() {
  const dispatch = useDispatch()
  const user = useSelector((state)=>{
    return state.user
  })

  useEffect(()=>{
    if(!user.userData) return
    const bootstrapUser = async()=>{
      try{
        const res = await axios.get(`${FRONTEND_URL}/auth/get`, { withCredentials:true })
        if(res.data?.user){
          dispatch(setUserdata(res.data.user))
        }
      }catch(e){
        // ignore if not authenticated
      }
    }
    bootstrapUser()
  },[])

  useEffect(()=>{
    if(!user.userData) return 
      const socket = io("http://localhost:3000", {
      query:{
        userid:user.userData._id
      }
    })
    dispatch(setsocket(socket))
    return ()=>{
     
      socket.disconnect()
    }
  },[user.userData])
  useEffect(()=>{
    if(!user.socket) return 
    user.socket.on("online", (onlineusers)=>{
       alert(`disconect the socket`)
      dispatch(setOnlineUsers(onlineusers))

    })

    return ()=>{
      user.socket.disconnect()
    }
  }, [user.socket])
  return (
    <div>
      <Toaster></Toaster>
      <Routes>
        <Route path='/' element={<Signin></Signin>}></Route>
        <Route path='/signin' element={<Singin></Singin>} ></Route>
        <Route path='/signup' element={<Signup></Signup>}></Route>
        <Route path='/inbox' element={<ChatPage></ChatPage>}></Route>
      </Routes>
    </div>
  )
}

export default App