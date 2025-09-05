import mongoose from "mongoose";

export const connectToDb = async()=>{
    try{
        const res = mongoose.connect(process.env.MONGO_URL)
    if(res){
        console.log("connected to databse ")
    }
    else{
        console.log(`could not connect to db`)
    }
    }
    catch(e){
        console.log(`error is comming fron db ${e.message}`)
    }
}