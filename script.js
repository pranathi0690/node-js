const op=require('os');
const fs=require('fs');
console.log(op.cpus().length);
console.log(1);
fs.readFileSync("contacts.txt",'utf-8',(err,result)=>{
    console.log(result);
});
console.log(2);
