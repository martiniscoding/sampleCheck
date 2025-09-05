import axios from 'axios'
import React, { useEffect } from 'react'
import { FRONTEND_URL } from '../../URL'
import { useDispatch } from 'react-redux'
import { setusers } from '../redux/userSlice'


export function fetchAllUsers() {
const dispatch = useDispatch()
 useEffect(()=>{
    const fetchAllUsers = async()=>{
        try{
            const res = await axios.get(`${FRONTEND_URL}/auth/allusers`, {
                withCredentials: true
            })
            console.log(res.data.allusers)
            dispatch(setusers(res.data.allusers))
        }
        catch(e){
            console.log( `error is comming from fetch all users ${e.message}`)
        }
    }
    fetchAllUsers()
 }, [])
}

export default fetchAllUsers