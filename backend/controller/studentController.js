const bcrypt=require("bcrypt")
const User = require("../models/student")

const studentLogin = async(req,res)=>{
    try{
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if(!email){
            return res.status(400).json({
                success:false,
                message:"No email Exsit"
            });
        }
        const validpassword=await bcrypt.compare(password,user.password)
        if(!validpassword){
            return res.status(400).json({
                success:false,
                message:"Password Incorrect"
            })
        }

        res.status(200).json({
            success:true,
            message:"Login Successfull",
            user:({
                id:user._id,
                name:user.name,
                email:user.email,
                password:user.password,
                preferredArea:user.preferredArea,
                college:user.college,
                department:user.department
            })
        })

    }catch(error){
        console.log(response.data.user)
    }
}
const studentRegister = async(req, res) =>{
    try{
        const { name, email, password, department, preferredArea, college} = req.body
        const hashedpassword= await bcrypt.hash(password,10)

        const existinguser=await User.findOne({email})
        if(existinguser){
            return res.status(409).json({
                success:false,
                message:"User already exist"
            })
        }

        const data = new User({
            name,
            email,
            password:hashedpassword,
            preferredArea,
            college,
            department
        })

        await data.save()
        res.status(200).json({
            success: true,
            message: "Data stored successfully",
            data: data
        })

    }catch(error){
        res.status(500).json({
            success: false,
            message: "Registraiton failed",
            data: error
        })
    }
}

module.exports = {studentRegister, studentLogin}