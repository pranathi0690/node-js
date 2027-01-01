/*const http=require('http');
const fs=require("fs");
const url=require("url");
const myServer=http.createServer((req,res)=>{
    const log=`${Date.now()}\n:${req.method}\n ${req.socket.remoteAddress}New Req Recieved`;
    const myUrl=url.parse(req.url);
    console.log(myUrl.pathname)
    fs.appendFile("log.txt",log,(err,data)=>{
     res.end("Your Server is here");
    })
})
myServer.listen(8000,()=>console.log("Server Started"));
*/
const express=require("express");
const http=require('http');
const app=express();
app.get('/',(req,res)=>{
    res.send("Hello from home page");
})
app.get('/about',(req,res)=>{
    res.send("Hello from about page");
})
const myServer=http.createServer(app); 
myServer.listen(8000,()=>{
    console.log("Server Started");
})