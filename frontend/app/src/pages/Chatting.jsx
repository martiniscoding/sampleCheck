import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { FRONTEND_URL } from '../../URL'
import { setmessages } from '../redux/userSlice'
import axios from 'axios'

function Chatting() {

const [chat, setChat] = useState("")
    
    const dispatch = useDispatch()
const user = useSelector((state)=>{
    return state.user
})
const currentUserId = user.userData?._id
const fetchMessages = async()=>{
    try{
        const res = await axios.get(`${FRONTEND_URL}/chat/all/${user.selectedUser._id}`,{
            withCredentials: true
        })
        dispatch(setmessages(res.data.allmessages))
    }
     catch(e){
    console.log(e.message)
}
}

const sendMessage = async(e)=>{
    e.preventDefault()
    try{
        
        const res = await axios.post(`${FRONTEND_URL}/chat/${user.selectedUser._id}`, {
            message: chat
        }, {
            withCredentials: true
        })
         fetchMessages()
  setChat("")
        
    }
    catch(e){
        console.log(e.message)
    }
}

useEffect(()=>{
     
   user.socket.on("new-message", () => {
    fetchMessages()
})
   
  
 },[user.socket])///even if you dont use user.scoket tb bhi chal jayga cause is page tk ane me user.socket define hochuka hai app.jsx me hi 

useEffect(()=>{
   
    fetchMessages()
}, [user.selectedUser])
  return (
    <div className='text-white p-3 flex flex-col gap-2  '>
        <div className='bg-white text-black text-xl font-bold flex justify-center'>{user.selectedUser?.email || ''}</div>
        <div className='text-white flex flex-col gap-3 w-full bg-black flex-1 '>
            {
                user.messages && user.messages.length>0 &&
                        
                    user.messages.map((message, index)=>{
                        const senderIdValue = typeof message.senderId === 'string' ? message.senderId : message.senderId?._id
                        const isMe= senderIdValue===currentUserId
                        return (
                            <div key={message._id || index} className={`flex w-full ${isMe?`justify-end`:`justify-start`}`}>
                                <div className='border p-2 rounded'>  
                                    {message.message}

                                </div>
                            </div>
                        )
                    })
                           
            }
        </div>
        <form className='fixed bottom-2  flex gap-3' onSubmit={sendMessage}>
            <input type="text" className='bg-white text-black w-200 ' value={chat} placeholder='say hi ' onChange={(e)=>{
                setChat(e.target.value)
            }} /> 
            <button className='bg-green-500 rounded '> send message</button>

        </form>
    </div>
  )
}

export default Chatting