//1.import mongoose
const mongoose=require('mongoose')
//2.crreat  schema -field with datatype
const userSchema=mongoose.Schema({
  firstName:String,
  gender:String,
  email:String,
  phone:Number,
  userName:String,
  Password:String

})
//3.create a model-collection name 
module.exports=mongoose.model('User',userSchema)