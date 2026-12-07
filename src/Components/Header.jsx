import Navbar from './Navbar'
import logoCars from '../assets/logoCars.png'
import headerHome from '../assets/headerHome.jpg'

function Header() {
  return (
    <header>
       < div className="logo">
            <img src={logoCars} alt="Logo" />
        </div>
      <Navbar />
        <div className="header-image">
            <img src={headerHome} alt="Header" />
        </div>
    </header>
  )
}

export default Header