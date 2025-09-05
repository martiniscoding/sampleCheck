import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setselectedUser } from '../redux/userSlice'


function AllUsers() {

    const dispatch= useDispatch()
    const user = useSelector((state)=>{
        return state.user
    })
    const clickedOnUser = (u)=>{
        dispatch(setselectedUser(u))

    }
  return (
    <div className='m-4 flex flex-col gap-5'>
        <div className='text-xl font-bold'>
            your email : {user.userData?.email || ''}
        </div>
        <div className='flex flex-col gap-4 '>
            {
               user.users && user.users.length >0 &&

                user.users.map((u)=>{
                    return (
                        <div key={u._id} className='relative flex  '>
                            <div className='font-bold w-full bg-white rounded py-2' onClick={()=>{
                            clickedOnUser(u)
                        }}>
                            {u.email}
                           </div>
                           {

                            user.onlineUsers&& user.onlineUsers.length>0 &&user.onlineUsers.includes(u._id) &&
                            <div className='absolute right-2 top-2 bg-green-500 rounded-full size-3'></div>
                           }
                        </div>
                    )
                })
               
            }

        </div>
        
    </div>
  )
}

export default AllUsers