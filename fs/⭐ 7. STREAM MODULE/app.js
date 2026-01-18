const fs = require("fs");


// const ws = fs.createWriteStream("output.txt");

// ws.write("Hello World\n");
// ws.end();

const rs  = fs.createReadStream("output.txt",{
    encoding:"utf-8",
    highWaterMark:64 * 1024
})

console.log(rs);
