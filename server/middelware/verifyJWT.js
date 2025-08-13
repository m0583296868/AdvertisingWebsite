const jwt=require("jsonwebtoken")

const verfyJWT=(req,res,next)=>{
const authHeader=req.headers.Authorization||req.headers.authorization
if(!authHeader?.startsWith("Bearer ")){
    return res.status(408).json({massage:"Unauthized"})
}

const token = authHeader.split(" ")[1]
jwt.verify(
    token,
    process.env.ACCESS_TOKEN_SECRET,
    (err, decode)=>{
        if(err)return res.status(401).json({massage:"forbidden"})
            req.user=decode
           

        next()
    }
)
}

module.exports=verfyJWT