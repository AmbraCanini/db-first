import { useState } from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Cars from './Pages/Cars'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">
      <Home />  
      <Navbar />
      <Cars />
    </div>
  )
}

export default App
