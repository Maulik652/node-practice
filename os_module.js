const os  = require("os");

console.log("cpu architecture" , os.arch());
console.log("platform" , os.platform());
console.log("user", os.userInfo());
console.log("total memeory", os.totalmem());
console.log("free memory" , os.freemem());
console.log("host name" , os.hostname());
console.log("network interface" , os.networkInterfaces());
console.log("cpu infomation" , os.cpus());
