import React from 'react'
import { useSelector } from 'react-redux'
import fetchAllUsers from '../hooks/fetchAllUsers'
import AllUsers from './AllUsers'
import Chatting from './Chatting'

function ChatPage() {
    fetchAllUsers()
    const user = useSelector((state)=>{
        return state.user
    })
  return (
    <div className='bg-black w-screen h-screen grid grid-cols-5 '>
        <div className='col-span-1 bg-red-500'>
            <AllUsers></AllUsers>
        </div>
        <div className='col-span-4 text-white  '>
            {
                user.selectedUser?<Chatting></Chatting>:(
                    <div className='bg-green-500'>
                        start chatting now 
                    </div>
                )
            }
        </div>
    </div>
  )
}

export default ChatPage