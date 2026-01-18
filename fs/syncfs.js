const fs  = require("fs");
const path  = require("path");
const fileName = "test.txt";
const filePath = path.join(__dirname,fileName)
// console.log(filePath);

const writeFile = fs.writeFileSync(fileName , "this is test file fot the fs module updated" ,'utf-8');
console.log(writeFile);
// const  readFile = fs.readFileSync(filePath , "utf-8");
// console.log(readFile.toString());
// console.log(readFile);

// const appendFile = fs.appendFileSync(filePath , "\n data is append" ,"utf-8");
// console.log(appendFile);

// const deleteFile = fs.unlinkSync(filePath);
// console.log(deleteFile);

//? rename the file name with sync way 
//? syntax:fs.readFileSync(oldpath , newpath);
// oldpath:current file path
// newPath:new update file path

// const updatefileName = "updatedtest.txt";
// const newFilePath = path.join(__dirname , updatefileName);
// console.log(newFilePath);

// const renameFile = fs.renameSync(filePath , newFilePath);
// console.log(renameFile);


