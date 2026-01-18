const EventEmitter  = require("events");
// const { emitter } = require("stream");

// you can define a class then always used the new keyword in the class

const emitter = new EventEmitter();

// call the emmiter which is the call the function and listner

// emitter.on("greet" , ()=>
//     {
//         console.log("hello sarena maulik");
// });

// emitter.emit("greet");


// using the prop u can also define the emiiter


//  emitter.on("greet" , (username, props)=>
//     {
//         console.log(`hyy${username} you are the ${props}`);
// });

// emitter.emit("greet", " sarena maulik welcome to the  node enviorment" , "full stack devloper");



// you can also create a object sing dot notation get the multiple value for single passing props ?


 emitter.on("greet" , (prop)=>
    {
        console.log(`hyy${prop.name} you are the ${prop.prof}`);
});

emitter.emit("greet", {name:" sarena maulik welcome to the  node enviorment" , prof:"full stack devloper"});


