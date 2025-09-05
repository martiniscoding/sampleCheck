import jwt from "jsonwebtoken"
export const authMid = async(req,res,next)=>{
    try{
        const token = req.cookies.token 
        const verifyToken =  jwt.verify(token , process.env.KEY)
        if(!verifyToken){
            return res.status(400).json({
                success: false , 
                msg:"not authenticated"
            })
        }
        req.id=verifyToken.id
        
        next()

    }
    catch(e){
        console.log(`error is comming from auth mid ware ${e.message}`)
    }
}