import mongoose from "mongoose";

const messageScehema =  new mongoose.Schema({
    senderId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"auth"
    },
    recieverId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"auth"
    },
    message :{
        type: String
    }
})

export const Message =  mongoose.model("message", messageScehema)