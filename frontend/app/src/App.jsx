import React, { useEffect, useMemo } from 'react'
import { Navigate, Route, Routes, useFetcher } from 'react-router-dom'
import Singin from './pages/signin'
import Signup from './pages/signup'
import { Toaster } from 'react-hot-toast'
import ChatPage from './pages/ChatPage'
import { useDispatch, useSelector } from 'react-redux'
import Signin from './pages/signin'
import { io } from 'socket.io-client'
import { setOnlineUsers, setsocket } from './redux/userSlice'

function App() {
  const dispatch = useDispatch()
  const user = useSelector((state)=>{
    return state.user
  })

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