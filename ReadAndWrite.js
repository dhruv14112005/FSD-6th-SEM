import fs from 'fs';
// const fs=require("fs");
console.log(fs);

const readFileSync=(file)=>{
    try{
        const data=fs.readFileSync(file,"utf-8");
        console.log(data);
    }catch(err){
        console.log("Error reading file",err);
    }
}

readFileSync("./example.txt");

// const appendFileSync=(file,data)=>{
//     try{
//         fs.appendFileSync(file,data);
//         console.log("File appended successfully");
//     }catch(err){
//         console.log("Error appending file",err);
//     }
// }
// appendFileSync("./example.txt","\nHi I am Dhruv");

// const writeFileSync=(file,data)=>{
//     try{
//         fs.writeFileSync(file,data);
//         console.log("File written successfully");
//     }catch(err){
//         console.log("Error writing file",err);
//     }
// }

// writeFileSync("./example.txt","This is an example file created using fs module in nodejs");
