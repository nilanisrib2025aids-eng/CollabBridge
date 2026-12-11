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
const limiter = require("./middleware/ratelimitmiddleware")
const projectRoutes = require("./routes/projectRoutes");

app.use(express.json())

const allowedorigins=[
    "http://localhost:5173",
    "https://collab-bridge-5wdz.vercel.app"
]

const corsOptions={
    origin:function(origin,callback){
        if(!origin){
            return callback(null,true)
        }
        if(allowedorigins.includes(origin)){
            callback(null,true)
        }
        else {
            callback(null, false)
        }
    },
    methods:["GET","POST","PUT","DELETE","PATCH"],
    allowedHeaders:["Content-Type","Authorization"]
}

app.use(cors(corsOptions))
app.use(express.json())

app.use(limiter)
app.use("/api/students",studentRoutes);
app.use("/api/auth",authRoutes);
app.use("/api/projects", projectRoutes);



app.get("/api/get",(req,res)=>{
    res.status(200).json({
        status: true,
        message:"Successfull"
    })
})

app.use(errorhandlingmiddleware)

app.listen(8000,()=>{
    console.log("Backend running on the port 8000")
    console.log("Running...")

})