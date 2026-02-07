const express = require("express")
const userModel = require("../models/model")
const authRouter =express.Router();
const jwt = require("jsonwebtoken")
const crypto = require("crypto")


authRouter.post("/register",async(req,res)=>{

    const {name,pass,email}= req.body;
    
    const isEmailexists  =  await userModel.findOne({email})
    if(isEmailexists){
      return res.status(409).json({message:"this is email is already exists"})
 
      }

      const hash =crypto.createHash("md5").update(pass).digest("hex")

      const user = await userModel.create({name,pass:hash,email})
  
      const token = jwt.sign({
        id:user._id,
        email:user.email
      },process.env.JWT_SECRET)
      
      res.cookie("jwt_token",token)

      res.status(201).json({
        message:"register successfully",
        user,
        token
      })

 
}
)



authRouter.post("/protected",(req,res)=>{
        console.log(req.cookies)
        res.status(200).json({
        message:"this is protected routes"
      })
})



authRouter.post("/login",async (req,res)=>{
  const {email,pass}=req.body
  const user =  await userModel.findOne({email});    
 
  if(!user){
  return res.status(404).json({
    message:"user not found with this email"
    })
  }

 const isPasswordMatch = user.pass===crypto.createHash("md5").update(pass).digest("hex")

 if(!isPasswordMatch){
    res.status(402).json({
    message:"invalid password"
  })
 }

const token = jwt.sign({
  id:user._id,
  
},process.env.JWT_SECRET)

res.cookie("jwt_token",token)

res.status(200).json({
  message:"your are logged In",
  user
})



})



module.exports = authRouter