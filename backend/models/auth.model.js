import mongoose from "mongoose";

const authSchema = await new mongoose.Schema({
    email:{
        type: String,
        unique : true,
        required: true
    },
    password:{
        type: String,
        required: true
    }
})

export const Auth = await mongoose.model("auth", authSchema)