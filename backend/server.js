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

app.use(express.json())

const allowedorigins=[
    "http://localhost:5173",
    "https://frontend-kappa-green-nyeqbtonby.vercel.app"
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
app.use("/api/students",limiter, studentRoutes);
app.use("/api/auth",limiter,authRoutes)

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