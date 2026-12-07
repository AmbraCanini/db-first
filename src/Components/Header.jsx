import Navbar from './Navbar'
import logoCars from '../assets/logoCars.png'
import headerHome from '../assets/headerHome.jpg'

function Header({ children, image = headerHome}) {
  return (
    <header className="header">
         <div className="header-image">
            <img src={image} alt="Header" />
        </div>
        <div className="header-content">
            <div className="logo">
                <img src={logoCars} alt="Logo" />
            </div>
            <Navbar />
        </div>
        {children}
    </header>
  )
}

export default Header