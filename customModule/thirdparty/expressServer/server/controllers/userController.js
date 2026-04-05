const User=require('../models/userSchema')
//get users 
exports.getUsers=async(req,res)=>{
  try {
    //data get from mongodb
    const allUsers=await User.find()
    res.status(200).json({allUsers})
  } catch (error) {
    res.status(500).json({errormessage:error})
  }
}
//add users post
exports.addUsers=async(req,res)=>{
 console.log("inside add");
 console.log(req.body);
 
  
  try {
//add users to mongodb put
    const {firstName,gender,email,phone,username,password}=req.body
    console.log(req.body);
    
    const newUser=await User({firstName,gender,email,phone,username,password})
    await newUser.save()//to save data to mongodb
    res.status(200).json({message:"user added!",newUser})
  } catch (error) {
    res.status(500).json({errormessage:error})
  }
}
// update -put
exports.deleteeUser=async(req,res)=>{
 console.log("inside add");
 console.log(req.body);
 
  
  try {
//add users to mongodb
    // const {firstName,gender,email,phone,username,password}=req.body
    // console.log(req.body);
    
    const deleteeUser=await User.findByIdAndUpdate({_id:req.params.id})
    //to save data to mongodb
    res.status(200).json({message:"user deleted!",deleteeUser})
  } catch (error) {
    res.status(500).json({errormessage:error})
  }
}
exports.updateUser=async(req,res)=>{
 console.log("inside add");
 console.log(req.body);
 
  
  try {
//add users to mongodb
    // const {firstName,gender,email,phone,username,password}=req.body
    // console.log(req.body);
    
    const updateUser=await User.findByIdAndUpdate({_id:req.params.id},req.body,{new:true})
    //to save data to mongodb
    res.status(200).json({message:"user updated!",updateUser})
  } catch (error) {
    res.status(500).json({errormessage:error})
  }
}