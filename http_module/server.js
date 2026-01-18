const http = require("http");


const server = http.createServer((req, res) =>{
    if(req.url === "/")
    {
        res.setHeader("Content-Type" ,"text/html");
        res.write("<h1>this is my first home page using node js! thanks thapa technical !</h1>");
        res.end();
    }
     if(req.url === "/about")
    {
        res.write("this is my first about page using node js! thanks Thapa!");
        res.end();
    }
});

const port = 3000;
server.listen(port , () =>{
    console.log(`Listning On Port:${port}`);
    
})



// how to create a server in http method lets given step by step 


// 1.Import the http module in your file.
// 2.Using the http.createServer method create a server and store or all the access the one perticular Event emitter(means store perticular one varible & automatically all the power access).
//3.After create a server then create a port and mostly used 3000 port and once u create then server.listen method you can sart the port show code top of step section.
//4. After create a port the back the createServer and given two parameter using the call back function (req , res) and the given one condition if true show the res..write method perticualr content and res.end();


// Note:- you also define the header