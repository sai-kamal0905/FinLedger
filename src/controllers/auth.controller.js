const userModel=require('../model/user.model');
const jwt=require('jsonwebtoken');
const emailservice=require('../service/email.service')
const tokenBlackListModel=require('../model/logout.model.js')




const userRegister =async (req,res)=>{
    const {email,name,password}=req.body;
    const user=await userModel.findOne({email:email})
    if(user){
        return res.status(400).json({message:"Email already exists"})
    }
   
    try{
        const newUser = await userModel.create({ email,name,password });
        const token=await jwt.sign({userId:newUser._id},process.env.JWT_SECRET,{expiresIn:'1h'})
        res.cookie('token',token)

        res.status(201).json({message:"User registered successfully",token:token})
        emailservice.sendTestEmail(newUser.email,newUser.name)


    }
    catch(err){
        console.error("Error registering user:",err);
        res.status(500).json({message:"Error registering user"})
    }
}



const userLogin=async (req,res)=>{
    const {email,password}=req.body;
    const user=await userModel.findOne({email:email}).select('+password');
    if(!user){
        return res.status(400).json({message:"Invalid email or password"})
    }
    try{
        const ismatch=await user.comparePassword(password);
        if(!ismatch){
            return res.status(400).json({message:"Invalid email or password"})
        }
        const token=await jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:'1h'})
        res.cookie('token',token)
        res.status(200).json({message:"User logged in successfully",token:token,user:{email:user.email,name:user.name}})
    }
    catch(err){
        console.error("Error logging in user:",err);
        res.status(500).json({message:"Error logging in user"})
    }


}



async function userLogoutController(req, res) {
    const token = req.cookies.token || req.headers.authorization?.split(" ")[ 1 ]

    if (!token) {
        return res.status(200).json({
            message: "User logged out successfully"
        })
    }



    await tokenBlackListModel.create({
        token: token
    })

    res.clearCookie("token")

    res.status(200).json({
        message: "User logged out successfully"
    })

}

module.exports={userRegister,userLogin,userLogoutController}
 