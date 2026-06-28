import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Login from "./pages/Login.jsx";
import Addstudent from "./pages/Addstudent.jsx";
import Showstudent from "./pages/Showstudent.jsx";
import Updatestudent from "./pages/Updatestudent.jsx";
import Deletestudent from "./pages/Deletestudent.jsx";
import Home from "./pages/Home.jsx";
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/add" element={<Addstudent />} />
        <Route path="/show" element={<Showstudent />} />
        <Route path="/update" element={<Updatestudent />} />
        <Route path="/delete" element={<Deletestudent />} />
      </Routes>
    </Router>
  </StrictMode>,
)
