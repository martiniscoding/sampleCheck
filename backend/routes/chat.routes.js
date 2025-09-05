import express from "express"

import { authMid } from "../midware/authmid.js"
import { getAllMessages, sendMessage } from "../controllers/sendMessage.controllers.js"
const app= express()

export const chatRouter = express.Router()

chatRouter.post("/:id", authMid,sendMessage )
chatRouter.get("/all/:id", authMid,getAllMessages)


