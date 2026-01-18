import mongoose from "mongoose";


// step 1: - create a  mongoose  connect  a mongo compass

try {
    await mongoose.connect("mongodb://localhost:27017/mongoose_middlware")
    mongoose.set("debug" ,true)
    
} catch (error) {
    console.error(error);
  process.exit(1);
}


// step 2: create a schema  with the field

const userSchema = mongoose.Schema({
    name:{type:String, require:true},
    email:{type:String, unique:true, require:"true"},
    Age:{type:Number, min:5, max:18, require:true},
    // createAt:{type:Date, default:Date.now()},
    // updateAt:{type:Date, default:Date.now()}

},{
    Timestamp:true
})

// userSchema.pre(["updateOne"], function(next) {
//     this.set({updateAt:Date.now()})
//     next;
    
// })

// step:3 - create a model after the create the schema 
const User  = mongoose.model("user" , userSchema);



// await User.create({name:"maulik", email:"maulik4567@gmail.com", age:21});

 await User.updateOne({email: "maulik4567@gmail.com"}, {$set:{name:"maulik"}})
await mongoose.connection.close();