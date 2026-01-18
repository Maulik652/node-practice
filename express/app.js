import  express from 'express'
import {PORT} from './env.js'
import path from "path"
// create a istense
const app = express();
 const staicPath = path.join(import.meta.dirname,"public")
    app.use(express.static(staicPath));

    app.use(express.urlencoded({extended:true}));


// app.get("/profile/:username", (req ,res) =>{

// //    console.log(import.meta.dirname);
// //    console.log(import.meta.url);
// // const filename = new URL(import.meta.url).pathname;
// //    console.log(filename);
// //    const Homepath = path.join(import.meta.dirname,"public" ,"index.html")

// //    res.sendFile(Homepath)
// console.log(req.params);
// res.send(`<h1> my username is ${req.params.username}`);


   
// } ) 

// app.get("/profile/:username/artical/:slug" , (req, res) =>{
//     console.log(req.params);
//     // url show is formated lets do this

//     const  formatedUrl = req.params.slug.replace(/-/g , "");
    
//     res.send(`<h1>Artical is ${req.params.username}  and blog is ${formatedUrl} </h1>`);
    
// })

// app.get("/product", (req ,res) =>{
//     console.log(req.query);
//     res.send("this is the product page");
    

// })

// app.get("/contact", (req,res) =>{
//     console.log(req.query);
//     res.redirect("/");
    

// })

app.post("/contact", (req,res) =>{
    console.log(req.body);
    res.redirect("/");
    

})
// const PORT  =process.env.PORT || 3000;

app.listen(PORT  , () =>{
    console.log(`your server is runing :- ${PORT}`);
    
})

