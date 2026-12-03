
import { Routes, Route, BrowserRouter } from 'react-router-dom'

import Home from './pages/home'
import Register from './pages/register'
import Login from './pages/login'
import ExploreProject from './pages/exploreProject'

import AdminDashboard from './pages/admin/admindashboard'
import Userdetails from './pages/admin/userdetails'
import Admin from './pages/admin/adminlayout'
import Profile from './pages/profile'

function App() {
    return (
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/exploreproject" element={<ExploreProject/>}/>
                <Route path="/admin" element={<Admin/>}>
                    <Route path="dashboard" element={<AdminDashboard/>}/>
                    <Route path="userdetails" element={<Userdetails/>}/>
                </Route>
                <Route path="/profile" element={<Profile/>}/>
            </Routes>
        
    )
}

export default App
