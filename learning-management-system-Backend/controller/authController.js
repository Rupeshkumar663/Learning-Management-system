import User from "../model/userModel.js";
import validator from "validator";
import bcrypt from "bcryptjs";
import genToken from "../config/token.js";
import sendMail from "../config/sendMail.js";

//signUp-----------------------------------------------------------------
export const signUp=async(req,res)=>{
  try{
    const {name,email,password,role}=req.body;
    let existUser=await User.findOne({ email });
    if(existUser){
      return res.status(400).json({message:"User already exists"});
    }
    if(!validator.isEmail(email)){
      return res.status(400).json({message:"Enter valid email"});
    }
    if(password.length<8){
      return res.status(400).json({message:"Password must be 8 characters"});
    }
    const hashpassword=await bcrypt.hash(password,10);
    const user=await User.create({name,email,password:hashpassword,role});
    const token=await genToken(user._id);
    res.cookie("token",token,{
      httpOnly:true,
      secure:true,         
      sameSite:"None",      
      path:"/",        
      maxAge:7*24*60*60*1000
    });
    return res.status(201).json({...user._doc,token});
  } catch(error){
    return res.status(500).json({message:`signUp error ${error}`});
  }
};

//login-----------------------------------------------------------------
export const login=async(req,res)=>{
  try{
    const {email,password}=req.body;
    const user=await User.findOne({ email });
    if(!user){
      return res.status(404).json({ message:"User not found"});
    }
    if(!user.password){
      return res.status(400).json({ message: "This account uses Google Sign-In. Please continue with Google." });
    }
    const isMatch=await bcrypt.compare(password,user.password);
    if(!isMatch){
      return res.status(400).json({message:"Incorrect password"});
    }
    const token=await genToken(user._id);
    res.cookie("token",token,{
      httpOnly:true,
      secure:true,
      sameSite:"None",
      path:"/",
      maxAge:7 * 24 * 60 * 60 * 1000
    });
    return res.status(200).json({ ...user._doc, token });
  } catch(error){
    return res.status(500).json({message:`Login error ${error}`});
  }
};

//logOut-----------------------------------------------------------------
export const logOut=async(req,res)=>{
  try{
    res.clearCookie("token",{
      httpOnly:true,
      secure:true,
      sameSite:"None",
      path:"/"
    });
    return res.status(200).json({message:"LogOut Successfully"});
  } catch(error){
    return res.status(500).json({message:`LogOut error ${error}`});
  }
};

//sendOTP-----------------------------------------------------------------
 export const sendOTP=async(req,res)=>{
  try {
     const cleanEmail=req.body.email?.trim();
     if(!cleanEmail){
      return res.status(400).json({message:"Email is required"});
     }
     const user=await User.findOne({
      email:{$regex:new RegExp(`^${cleanEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") }
     });
     if(!user){
      return res.status(404).json({ message: "User not found with this email" });
     }
     const otp=Math.floor(1000 + Math.random() * 9000).toString();
     user.resetOtp=otp;
     user.otpExpires=Date.now() + 5 * 60 * 1000;
     user.isOtpVerified=false;
     await user.save();
     await sendMail(user.email,otp);
     return res.status(200).json({ message:"OTP sent successfully" });
    } catch(error){
    console.log("sendOTP error:",error);
    return res.status(500).json({ message: error?.message || "Failed to send OTP" });
   }
 };

//verifyOTP-----------------------------------------------------------------
 export const verifyOTP = async (req, res) => {
  try {
    const cleanEmail=req.body.email?.trim();
    const { otp }=req.body;
    const user=await User.findOne({
      email:{$regex:new RegExp(`^${cleanEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i")}
    });
    if(!user || user.resetOtp !== String(otp).trim() || user.otpExpires < Date.now()){
      return res.status(400).json({message:"Invalid or expired OTP"});
    }
    user.isOtpVerified=true;
    user.resetOtp=undefined;
    user.otpExpires=undefined;
    await user.save();
    return res.status(200).json({message:"OTP verified successfully"});
   } catch(error){
    return res.status(500).json({message:`verifyOtp error:${error.message}`});
   }
  };

//resetpassword-----------------------------------------------------------------
 export const resetpassword=async(req,res)=>{
  try {
    const cleanEmail=req.body.email?.trim();
    const { password }=req.body;
    const user=await User.findOne({
      email:{$regex:new RegExp(`^${cleanEmail.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i")}
    });
    if(!user || !user.isOtpVerified){
      return res.status(400).json({message:"OTP verification is required"});
    }
    const hashPassword=await bcrypt.hash(password, 10);
    user.password=hashPassword;
    user.isOtpVerified=false;
    await user.save();
    return res.status(200).json({ message: "Reset Password Successfully"});
   } catch(error){
    return res.status(500).json({ message: "Reset password error"});
  }
 };
//googleAuth-----------------------------------------------------------------
 export const googleAuth=async(req,res)=>{
  try{
     const {name,email,role}=req.body
     let user=await User.findOne({email})
     if(!user){
      user=await User.create({
        name,
        email,
        role:role || "student"
      })
   }
   let token=await genToken(user._id)
      res.cookie("token",token, {
      httpOnly:true,
      secure:true,
      sameSite:"None",
      path: "/",
      maxAge:7*24*60*60*1000
    });
    return res.status(200).json({ ...user._doc, token });
  } catch(error){
    return res.status(500).json({message:`Google error ${error}`});
  }
}