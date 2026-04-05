
const mongoose=require('mongoose')
const config="mongodb+srv://Angel:Luminar@cluster0.uctbo9f.mongodb.net/UserDb?appName=Cluster0"
mongoose.connect(config).then(res=>{
  console.log("Connection established");
  
})
.catch(err=>{
  console.log("Mongo db err",err);
  
})