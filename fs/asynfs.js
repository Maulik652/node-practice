const fs  = require("fs");
const path = require("path");


const fileName = "asynctest.txt";
const filepath = path.join(__dirname , fileName)


//write the file with the async way:-
// fs.writeFile(filepath , "this is a way of the write file with async" ,'utf-8' ,(err) =>{
//     if(err) console.error(err);
//     else console.log("create the file with the data");
// })




// readFile the file with the async way:-

// fs.readFile(filepath , 'utf-8' ,(err ,data) =>{
//     if(err) console.error(err);
//     else console.log(data);
// })




//append the file with the async way:-
// fs.appendFile(filepath , "\n append new data for the async way" ,'utf-8' ,(err) =>{
//     if(err) console.error(err);
//     else console.log("create the file with the data");
// })




//deleteFile with the async way:-
fs.unlink(filepath ,(err) =>{
    if(err) console.error(err);
    else console.log("file has been deleted");
});






