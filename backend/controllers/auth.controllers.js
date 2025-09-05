import { Auth } from "../models/auth.model.js"
import mongoose from "mongoose"
import jwt from "jsonwebtoken"
export const signUp = async(req,res)=>{
    const email= req.body.email
    const password = req.body.password

    const signup = await Auth.create({
        email: email,
        password:password
    })
    if(!signUp){
        return res.status(400).json({
            success:false , 
            msg:"could not signup"
        })
    }
    res.status(200).json({
        success: true,
        msg:"signed up successfully"
    })

}

export const signIn= async(req,res)=>{
    const email= req.body.email
    const password = req.body.password 
    
    const searchUser = await Auth.findOne({
        email:email
    })
    if(!searchUser){
        return res.status(400).json({
            sucq:false ,
            msg:"user do not exist pls signup first "
        })
    }
    const token = jwt.sign({
        id:searchUser._id
    }, process.env.KEY, {
        expiresIn:"24h"
    } )
    res.status(200).cookie("token", token, {
        maxAge:24*60*60*1000
    }).json({
        success: true ,
        msg:"login successfully",
        user:searchUser
    })
 

}
export const userData= async(req,res)=>{
    try{
        const id = req.id
        const user = await Auth.findById(id)
        res.status(200).json({
            user:user
        })
    }
    catch(e){
        console.log(e.message)
    }
}

export const allUsers = async(req,res)=>{
    const allUsers = await Auth.find(
        {
            _id:{
                $ne:req.id
            }
        }
    ).select("-password")
    res.status(200).json({
        allusers:allUsers
    })
}