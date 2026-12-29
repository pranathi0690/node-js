const http=require('http');
const fs=require("fs");
const myServer=http.createServer((req,res)=>{
    const log=`${Date.now()}: ${req.socket.remoteAddress}New Req Recieved`;
    fs.appendFile("log.txt",log,(err,data)=>{
     res.end("Your Server is here");
    })
})
myServer.listen(8000,()=>console.log("Server Started"));
