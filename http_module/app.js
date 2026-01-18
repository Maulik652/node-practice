import http from "http"

const server  = http.createServer((req ,res)=>{
    if(req.url === "/")
    {
        res.end("home page");

    }else{
       
        res.end("page not found!")
    }

})

const port = 3000;
server.listen(port , (err) =>{
    if(err) console.error(err);
    else console.log(`your server runing is:- ${port}` );
    
    
})


