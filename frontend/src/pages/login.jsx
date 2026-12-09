
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom';
import API from '../components/api';
import {jwtDecode} from "jwt-decode";

function Login() {
    const location=useLocation();
    const [logindata,setLogindata]=useState({
        email:" ",
        password:" "
    })
    const navigate=useNavigate();
    function handlechange(e){
        e.preventDefault();
        setLogindata({
            ...logindata,
            [e.target.name]:e.target.value
        })
    }
    const formsubmit=async(e)=>{
        const registerdata=location.state
        e.preventDefault();
        try{
            const response=await API.post("/api/auth/login",logindata)
            if(response.data.success===true){
                localStorage.setItem("token",response.data.token)
                const decode=jwtDecode(response.data.token)
                if(decode.role==="admin"){
                    alert("Login Successful!!");
                    navigate("/admin/userdetails",{state:response.data.message})
                }
                else{
                    alert("Login Successful");
                    navigate("/",{state:response.data.message})
                }
            }
        }
        catch(error){
            console.log(error)
        }
    }
    return (
        <div className="h-screen bg-blue-100 flex justify-center items-center p-4">
            <form onSubmit={formsubmit} className="bg-white p-6 rounded-2xl shadow-2xl shadow-blue-900 w-full max-w-sm">
                <h1 className="text-3xl font-bold text-blue-900 text-center mb-4">CollabBridge</h1>
                <h2 className="text-2xl font-bold text-black-800 text-center mb-6">Login</h2>

                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">Email</label>
                <input type="email" placeholder="Enter your email" required name="email" onChange={handlechange} className="text-gray-700 border gray rounded-md w-full font-medium mb"/>
                <br /><br />

                <label htmlFor="password" className="block text-gray-700 font-medium mb-2">Password</label>
                <input type="password" placeholder="Enter your password" required name="password" onChange={handlechange} className="text-gray-700 border gray rounded-md w-full font-medium mb"/>
                <br /><br />
                
                <button type="submit" className="w-full bg-blue-700 font-bold text-white p-3 rounded-2xl hover:bg-blue-900">Login</button>

                <p className="text-center text-gray-600 mt-5">
                    Don't have an account?
                    <Link to="/register" className="text-blue-700 font-semibold hover:text-blue-900"> Register</Link>
                </p>
            </form>
            
        </div>
    )
}

export default Login
