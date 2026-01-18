const fs  = require("fs");
const path  = require("path");

const fileName = "fspromisese.txt";
const filepathh= path.join(__dirname,fileName , ) 
console.log(filepathh);

const file1 = __dirname
 fs.promises.readdir(file1).then(
 ).catch((err)=> console.error(err));