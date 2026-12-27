const fs=require("fs");
/*fs.writeFile('./test.txt','Hey hello!',(err)=>{});*/
fs.readFile('./contacts.txt','utf-8',(err,result)=>{
    if(err){
        console.log("Error")
    }
    else{
        console.log(result)
    }
});
const res=fs.readFileSync("./test.txt","utf-8");
console.log(res);
