//1.import fs module (buildin module)
const fs=require('fs')
// fs.writeFileSync("text.txt","Hai im Angel")
//its an asynchronous method 
fs.writeFile("text","Hello world",(err)=>{
  if (err) {
    console.log(err);
    
  } else {
    console.log("File created");
    
  }
})
//operating system-it gives information about our operating system
const os=require('os')
console.log(os.userInfo());
console.log(os.hostname());
console.log(os.totalmem());
console.log(os.platform());
console.log(os.freemem());





