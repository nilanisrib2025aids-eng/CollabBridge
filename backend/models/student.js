const mongoose=require("mongoose");
const studentSchema=new mongoose.Schema({
    name:String,
    email:String,
    password:String,
    age:Number
})

module.exports=mongoose.model("User",studentSchema);