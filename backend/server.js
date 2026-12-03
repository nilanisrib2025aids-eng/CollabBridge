const express = require("express")
const cors = require("cors")
const app=express()
app.use(cors())

const connectDB = require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const studentRoutes = require("./routes/studentRoutes")
const authRoutes=require("./routes/authRoutes")
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware")

app.use(express.json())

app.use("/api/students", studentRoutes);
app.use("/api/auth",authRoutes)

app.get("/api/get",(req,res)=>{
    res.status(200).json({
        status: true,
        message:"Successfull"
    })
})

app.use(errorhandlingmiddleware)

app.listen(8000,()=>{
    console.log("Backend running on the port 8000")
    console.log("Running")

})