const fs  = require("fs");
const readline  = require("readline");




const rl = readline.createInterface(
    {
        input:process.stdin,
        output:process.stdout,
    }
)
// console.log(rl);

const fileCreation = () =>{
    rl.question('Enter your File name:', (filename) =>{
        rl.question('Enter the content for your file:', (content) =>{
            fs.writeFile(`${filename}.txt`, content , (err) =>{
                if(err) console.error(err);
                else console.log(`file "${filename}.txt" created  successfully`);
                
                
            })
            rl.close();    
        })
    }
)}

fileCreation();

