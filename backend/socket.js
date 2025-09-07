import {createServer} from "http"
import express from "express"
import { Server } from "socket.io"

export const app=express()
export const server=createServer(app)
export const io= new Server(server, {
    cors:{
        origin:"*",
        credentials:true
    }
})
const userSocketMap ={

}

export const getSocketId= (userid)=>{
    return userSocketMap[userid]


}


io.on("connection", (socket)=>{
    const id = socket.handshake.query.userid
    console.log(`your id is`, socket.id)

    if(id!=undefined){
        userSocketMap[id]=socket.id
        console.log(userSocketMap)
    }

    io.emit("online",Object.keys(userSocketMap) )
    socket.on("disconnect", ()=>{
        delete userSocketMap[id]
        console.log(`user left`)
    })
    
    
   
})