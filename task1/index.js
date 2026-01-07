import fs from "fs";
import path from "path";
import express from "express"
let app=express();
let port=process.env.PORT || 8000;

let data=process.argv;
//console.log(data[2])

fs.writeFile('data.txt', data[2], 'utf8', (error) => {
    if (error) {
        console.error('An error occurred while writing to the file:', error);
        return;
    }
    console.log('File has been written successfully.');
});
fs.readFile('data.txt','utf-8',(err,data)=>{
    if(err){
        console.log(`err:${err}`)
    }else{
        console.log(`ur data:${data}`)
    }
})

app.listen(port,()=>{
    console.log(`app running on port:${port}`)
})