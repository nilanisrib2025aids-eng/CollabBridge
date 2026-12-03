const User=require("../models/student")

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

const getUserById = async(req,res) => {
    try{
        const students = await User.findById(req.user.id).select("-password")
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

module.exports={getUsers,getUserById}