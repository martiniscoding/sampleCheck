import dotenv from "dotenv"
dotenv.config()
import express from 'express'
import { connectToDb } from "./db.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import { authRouter } from "./routes/auth.routes.js"
import { chatRouter } from "./routes/chat.routes.js"
import { server } from "./socket.js"
import {app} from "./socket.js"
app.use(express.json())

connectToDb()
app.use(cors({
    origin:"http://localhost:5173",
    credentials: true
    
}))
app.use(cookieParser())


app.use("/api/auth" , authRouter)
app.use("/api/chat", chatRouter)


const PORT = process.env.PORT
server.listen(PORT, ()=>{
    console.log(`server started at ${PORT}`)
})




