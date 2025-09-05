import axios from 'axios'
import React, { useState } from 'react'
import { FRONTEND_URL } from '../../URL'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

function Signup() {
    const navigate = useNavigate()
    const [form, setForm]= useState({
        email:"",
        password:""
    })

    const handleForm = (e)=>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        })
    }
    const Register = async(e)=>{
        e.preventDefault()
        try{
            const res = await axios.post(`${FRONTEND_URL}/auth/signup`, {
                email:form.email,
                password:form.password
            }, {
                withCredentials: true
            })
            if(res.data.success== true){
                setForm({
                    email:"",
                    password:""
                })
                toast.success(res.data.msg)
                navigate("/signin")
            }
        }
        catch(e){
           
            toast.error("error occured")
        }

    }
  return (
    <div className='bg-black flex gap-4 flex-col items-center justify-center text-white min-h-screen'>
        <div className='text-4xl font-bold '>
            SIGNUP
        </div>
        <form className='flex flex-col gap-4 text-black  text-center' onSubmit={Register}>
            <input type="text" className='text-center bg-white rounded-3xl' placeholder='email' name='email' onChange={handleForm}   />
           <input type="text" className='text-center bg-white rounded-3xl' placeholder='passworde' name='password'  onChange={handleForm}  />
           <button className='bg-green-500 rounded-3xl px-3 text-black font-bold'>
            Register Now
        </button>
        </form>
        
        
    </div>
  )
}

export default Signup