const express=require('express')
require('./config/db.js')
const userRouter=require('./routes/userRoute.js')
const exApp=express()
exApp.use(express.json())
exApp.use(userRouter)
exApp.get("/",(req,res)=>{
  res.send("Welcome to express")
})
exApp.get("/about",(req,res)=>{
  res.send("About this")
})
exApp.listen(3000,()=>{
  console.log("express is running on the port 3000");
  
}) 