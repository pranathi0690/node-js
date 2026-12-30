const fs=require("fs");
function logRequest(url){
    const log=`${Date.now()} - ${url} Request Receieved\n`;
    fs.appendFile("./log.txt",log,(err)=>{
        if(err){
            console.log("Error");
        }else{
            console.log("Request Recieved\n");
        }
    });
}
module.exports=logRequest;