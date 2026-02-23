const usemodel=require('../model/user.model');
const jwt=require('jsonwebtoken');
const blacklist=require('../model/logout.model')



async function authMiddleware(req,res,next){
    const autthorization=req.headers.authorization;
    const token= req.cookies.token || autthorization?.split(' ')[1]; 
    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }
    const blacklist=await blacklist.fineone({token})
    if(blacklist){
        return res.status(401).json({message:"unauthorized token"})
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        const user=await usemodel.findById(decoded.userId);
        if(!user){
            return res.status(401).json({message:"Unauthorized"})


    } 
        req.user=user;
        next();
}
catch(err){
    console.error("Error in auth middleware:",err);
    res.status(401).json({message:"Unauthorized"})
}
}


async function checkSystemUser(req,res,next){
        const token=req.cookies.token || req.headers.authorization?.split(' ')[1];
        if (!token){
            return res.status(401).json({message:"Unauthorized"})
        }
         const blacklist=await blacklist.fineone({token})
        if(blacklist){
        return res.status(401).json({message:"unauthorized token"})
        }
        try{
            const decoded=jwt.verify(token,process.env.JWT_SECRET);
            const user=await usemodel.findById(decoded.userId).select('+systemuser');
            if(!user.systemuser){
                return res.status(403).json({message:"Forbidden: System user access required"})
            }
            req.user = user; 
            
            next();
        }catch(err){
            console.error("Error in checkSystemUser middleware:",err);
            res.status(401).json({message:"Unauthorized"})
        }
}

module.exports={authMiddleware,checkSystemUser};
