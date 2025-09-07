import { Socket } from "socket.io";
import { Message } from "../models/message.model.js";
import { getSocketId, io } from "../socket.js";

export const sendMessage = async (req, res) => {
  try {
    const senderId = req.id;
    const recieverid = req.params.id;
    const message = req.body.message;

    const createMessage = await Message.create({
      senderId: senderId,
      recieverId: recieverid,
      message: message,
    });
    const socketid = getSocketId(recieverid)
    console.log(`reciver socket id is `, socketid)
    if(socketid){
      io.to(socketid).emit("new-message", createMessage)
    }
    res.status(200).json({
      message: createMessage,
    });
  } catch (e) {
    console.log(`erro is comming fromn sendn message ${e.message}`);
  }
};

export const getAllMessages = async (req, res) => {
  try {
    const senderId = req.id;
    console.log(`sender id is ${senderId}`);
    const recieverid = req.params.id;

    const getAllMessages = await Message.find({
      $or: [
        {
          senderId: senderId,
          recieverId: recieverid,
        },
        {
          senderId: recieverid,
          recieverId: senderId,
        },
      ],
    })
      .populate("senderId")
      .populate("recieverId");
    

    res.status(200).json({
      allmessages: getAllMessages,
    });
  } catch (e) {
    console.log(`error is comming from get all messages ${e.message}`);
  }
};
