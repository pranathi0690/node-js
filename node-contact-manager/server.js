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
        let body="";
        req.on('data',(chunk)=>{
            body=body+chunk;
        })
        req.on('end',()=>{
            const contact=JSON.parse(body);
            fs.readFile("./contacts.json","utf-8",(err,data)=>{
                if(err){
                    res.statusCode=500;
                    res.end("Error reading contacts");
                    return;
                }
                const contacts=JSON.parse(data);
                contacts.push(contact);
                const updatedContacts=JSON.stringify(contacts,null,2);
                fs.writeFile('./contacts.json',updatedContacts,(err)=>{
                    if(err){
                        res.statusCode=500;
                        res.end("Error saving contact");
                        return;
                    }
                })
                console.log(contacts);
                res.end("Contact added");
            })
            console.log(contact);
            res.end("Contact Received");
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