import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
const transporter=nodemailer.createTransport({
  host:"smtp.gmail.com",
  port:587,
  secure:false,
  auth:{
    user:process.env.USER_EMAIL?.trim(),
    pass:process.env.USER_PASSWORD?.replace(/\s+/g, ""),
  },
  connectionTimeout:10000,
  greetingTimeout:10000,
  socketTimeout:10000,
});

const sendMail=async(to,otp)=>{
  if (!process.env.USER_EMAIL || !process.env.USER_PASSWORD){
    throw new Error("Email credentials (USER_EMAIL / USER_PASSWORD) missing on server");
  }
  await transporter.sendMail({
    from:`"VIRTUAL COURSES"<${process.env.USER_EMAIL.trim()}>`,
    to:to,
    subject:"Reset your password",
    html:`<p>Your OTP for Password Reset is <b>${otp}</b>. It expires in 5 minutes.</p>`,
  });
};

export default sendMail;