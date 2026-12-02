const bcrypt=require("bcrypt")
const User = require("../models/student")
const dotenv=require("dotenv")
const jwt=require("jsonwebtoken")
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

        const token=jwt.sign(
            {
                id:user._id,
                role:"student"
            },
            process.env.JWT_SECRET,{
                expiresIn:"1d"
            }
        );

        res.status(200).json({
            success:true,
            message:"Login Successfull",
            user:{
                id:user._id,
                name:user.name,
                email:user.email,
                preferredArea:user.preferredArea,
                college:user.college,
                department:user.department
            },
            token:token
        })

    }catch(error){
        console.log(error)
        res.status(500).json({
            success:false,
            message:error.message
        })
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

const getUsers = async(req,res) => {
    try{
        const students = await User.find().select("-password")
        res.status(200).json({
            success: true,
            message: "data fetched",
            data: students
        })
    } catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


module.exports = {studentRegister, studentLogin, getUsers}