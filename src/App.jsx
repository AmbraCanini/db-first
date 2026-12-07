import { BrowserRouter, Routes, Route } from "react-router";
import Home from './Pages/Home'
import Cars from './Pages/Cars'
import './App.css'

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
