const EventEmitter = require("events");

const emitter = new EventEmitter();



const eventCounts = {
    "user-login":0,
    "user-logout":0,
    "user-purchage":0,
    "profile-updated":0,

}




emitter.on("loginEvent" , (args) =>{
    eventCounts["user-login"]++;
    console.log(`Login success ! welcome ${args}`);
    
})
emitter.on("logoutEvent" , (logs) =>{
    eventCounts["user-logout"]++;
    console.log(`See You soon ${logs}`);
    
})

emitter.on("purchageEvent" , (purchs) =>{
    eventCounts["user-purchage"]++;
    console.log(`you have product sucessfully  ${purchs}`);
    
})

emitter.on("updatedEvent" , (updata,emial) =>{
    eventCounts["profile-updated"]++;
    console.log(` ${updata} updated your email sucess ! ${emial}` );
    
})
emitter.on("infoSummary" , () =>{
   for(let event in eventCounts)
   {
    console.log(event,":",eventCounts[event]);
    
   }
})




emitter.emit("loginEvent" , "maulik");
emitter.emit("logoutEvent" , "maulik");
emitter.emit("purchageEvent" , "I phonne13");
emitter.emit("updatedEvent" , "maulik", "e-mail");
emitter.emit("infoSummary" );



