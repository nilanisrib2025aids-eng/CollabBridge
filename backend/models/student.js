const mongoose=require("mongoose");
const studentSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name is required"],
        minlength:[3,"Name must contain atleast 3 char"]
    },
    email:{
        type:String,
        required:[true,"Email required"],
        trim:true,
        lowercase:true,
        unique:true
    },
    password:{
        type:String,
        required:[true,"Password is required"],
        minlength:[8,"Password should be length of 8"]
    },
    preferredArea:{
        type:String,
        minlength:[3,"Length must be 3"]
    },
    college:{
        type:String,
        required:[true,"College name needed"],
        minlength:[8,"Must be length of 8"]
    },
    department:{
        type:String,
        required:true,
        minlength:[3,"Must be length of 3"]
    },
    role:{
        type:String,
        default:"student"
    },
    profilePhotoKey:{
        type:String,
        default:null
    }

})

module.exports=mongoose.model("Student",studentSchema);