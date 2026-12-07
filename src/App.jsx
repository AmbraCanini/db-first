import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Cars from './Pages/Cars'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
