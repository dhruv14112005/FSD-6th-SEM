import fs from "fs/promises";

const readFile = async(file) => {
    try{
        const data = await fs.readFile(file,"utf-8");
        console.log(data);
    }catch(err){
        console.log("Error reading file",err);
    }
}

readFile("./example2.txt");

const appendFile= async(file,data)=>{
    try{
        await fs.appendFile(file,data);
        console.log("File appended successfully");
    }catch(err){
        console.log("Error appending file",err);
    }
}

// appendFile("./example2.txt","\nGood Afternoon")

const writeFile = async(file,data) => {
    try{
        await fs.writeFile(file,data);
        console.log("File written successfully");
    }catch(err){
        console.log("Error writing file",err);
    }
}

// writeFile("./example2.txt","Good Morning");