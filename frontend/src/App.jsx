
import { Routes, Route, BrowserRouter } from 'react-router-dom'

import Home from './pages/home'
import Register from './pages/register'
import Login from './pages/login'
import ExploreProject from './pages/exploreProject'

function App() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/exploreproject" element={<ExploreProject/>}/>
        </Routes>
        
    )
}

export default App
