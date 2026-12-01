const express = require("express")
const cors = require("cors")
const app=express()
app.use(cors())

const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const studentRoutes = require("./routes/studentRoutes")

app.use(express.json())

app.use("/api/students", studentRoutes);

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        status: true,
        message:"Successfull"
    })
})
app.listen(8000,()=>{
    console.log("Backend running on the port 8000")
    console.log("Running")

})