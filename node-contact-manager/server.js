const http=require("http");
const logReq=require("./logger");
const fs=require("fs");
const myServer=http.createServer((req,res)=>{
    logReq(req.url);
    console.log(req.url);
    console.log(req.method);
    if(req.url==='/'){
        res.end("Welcome to Mini Contact Manager");
    }
    else if(req.url==='/contacts' && req.method==='POST'){
        let body=" ";
        req.on('data',(chunk)=>{
            body=body+chunk;
        })
        req.on('end',()=>{
            const contact=JSON.parse(body);
            console.log(contact);
            res.end("Contact Receieved");
        })
    }
    else if(req.url==='/about'){
        res.end("This is a contact manager application");
    }
    else if(req.url==="/logs"){
        res.end("Here are your logs");
    }
    else{
        res.statusCode=404;
        res.end("404 Page Not found");
    }
})
myServer.listen(8000,()=>console.log("Server Created"));