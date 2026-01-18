import debug from "debug";
import mongoose from "mongoose";


try {
    await mongoose.connect("mongodb://localhost:27017/mongoose_database")
    mongoose.set("debug" ,true)
    
} catch (error) {
    console.error(error);
  process.exit(1);
}

const userSchema = mongoose.Schema({
    name:{type:String, require:true},
    email:{type:String, unique:true, require:"true"},
    Age:{type:Number, min:5, max:18, require:true},
    Jdate:{type:Date , require:true},
    createAt:{type:Date, default:Date.now()}
})

const User = mongoose.model("user" , userSchema);

await User.create({name:"maulik", email:"maulik4567@gmail.com", age:21, Jdate:"12-05-2014"});

await mongoose.connection.close();