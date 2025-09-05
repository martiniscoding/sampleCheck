import express from "express"
import { allUsers, signIn, signUp, userData } from "../controllers/auth.controllers.js"
import { authMid } from "../midware/authmid.js"
const app= express()

export const authRouter = express.Router()

authRouter.post("/signup",signUp )
authRouter.post("/signin", signIn)
authRouter.get("/get", authMid, userData)
authRouter.get("/allusers", authMid, allUsers)

